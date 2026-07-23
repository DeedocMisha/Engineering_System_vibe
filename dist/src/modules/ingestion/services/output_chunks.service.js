"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.OutputChunksService = void 0;
const common_1 = require("@nestjs/common");
const crypto = __importStar(require("crypto"));
let OutputChunksService = class OutputChunksService {
    CHUNK_SIZE = 1000;
    CHUNK_OVERLAP = 200;
    createChunks(data) {
        if (!data || !Array.isArray(data))
            return [];
        const flatFiles = data.flat();
        const uniqueFiles = Array.from(new Map(flatFiles.map((f) => [f.path, f])).values());
        const result = [];
        for (const file of uniqueFiles) {
            const fileHash = this.hash(file.content || '');
            const chunks = this.smartChunking(file.content || '');
            chunks.forEach((chunk, index) => {
                const chunkHash = this.hash(chunk);
                result.push({
                    id: this.generateId(file.path, index),
                    content: chunk,
                    fileName: file.fileName,
                    source: file.path,
                    fileHash,
                    chunkHash,
                    metadata: {
                        size: file.metadata.size,
                        type: file.metadata.type,
                        lastModified: file.metadata.lastModified,
                        chunkIndex: index,
                        totalChunks: chunks.length,
                    },
                });
            });
        }
        const uniqueChunks = Array.from(new Map(result.map((c) => [c.chunkHash, c])).values());
        return uniqueChunks;
    }
    smartChunking(text) {
        if (!text || text.length === 0)
            return [];
        if (text.length <= this.CHUNK_SIZE) {
            return [text];
        }
        const chunks = [];
        let start = 0;
        while (start < text.length) {
            let end = start + this.CHUNK_SIZE;
            if (end >= text.length) {
                chunks.push(text.substring(start));
                break;
            }
            end = this.findBreakPoint(text, start, end);
            chunks.push(text.substring(start, end));
            start = end - this.CHUNK_OVERLAP;
            if (start < 0 || start >= text.length) {
                break;
            }
        }
        return chunks;
    }
    findBreakPoint(text, start, targetEnd) {
        const searchStart = Math.max(0, start);
        const searchEnd = Math.min(targetEnd + 100, text.length);
        const searchWindow = text.substring(searchStart, searchEnd);
        let breakPoint = searchWindow.lastIndexOf('\n\n');
        if (breakPoint > this.CHUNK_SIZE * 0.6) {
            return start + breakPoint + 2;
        }
        breakPoint = searchWindow.lastIndexOf('\n');
        if (breakPoint > this.CHUNK_SIZE * 0.6) {
            return start + breakPoint + 1;
        }
        breakPoint = searchWindow.lastIndexOf(' ', this.CHUNK_SIZE);
        if (breakPoint > this.CHUNK_SIZE * 0.5) {
            return start + breakPoint + 1;
        }
        return start + this.CHUNK_SIZE;
    }
    hash(content) {
        return crypto.createHash('sha256').update(content).digest('hex');
    }
    generateId(path, index) {
        return crypto.createHash('md5').update(`${path}_${index}`).digest('hex');
    }
};
exports.OutputChunksService = OutputChunksService;
exports.OutputChunksService = OutputChunksService = __decorate([
    (0, common_1.Injectable)()
], OutputChunksService);
//# sourceMappingURL=output_chunks.service.js.map