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
exports.MdParserService = void 0;
const common_1 = require("@nestjs/common");
const fs = __importStar(require("fs/promises"));
const path = __importStar(require("path"));
let MdParserService = class MdParserService {
    async parseFile(filePath) {
        try {
            const buffer = await fs.readFile(filePath);
            const content = buffer.toString('utf-8');
            const stats = await fs.stat(filePath);
            return {
                fileName: path.basename(filePath),
                path: filePath,
                content: content.trim(),
                metadata: {
                    size: stats.size,
                    encoding: 'utf-8',
                    lastModified: stats.mtime,
                    type: path.extname(filePath).toLowerCase(),
                },
            };
        }
        catch (error) {
            throw new Error(`Failed to parse MD file ${filePath}: ${error.message}`);
        }
    }
    async parseDirectory(directoryPath) {
        try {
            const files = await fs.readdir(directoryPath);
            const mdFiles = files.filter((file) => ['.md', '.markdown'].includes(path.extname(file).toLowerCase()));
            const results = await Promise.all(mdFiles.map(async (fileName) => {
                const filePath = path.join(directoryPath, fileName);
                return await this.parseFile(filePath);
            }));
            return results;
        }
        catch (error) {
            throw new Error(`Failed to parse MD directory ${directoryPath}: ${error.message}`);
        }
    }
};
exports.MdParserService = MdParserService;
exports.MdParserService = MdParserService = __decorate([
    (0, common_1.Injectable)()
], MdParserService);
//# sourceMappingURL=md-parser.service.js.map