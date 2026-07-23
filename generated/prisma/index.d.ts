
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Document
 * 1. Логическая сущность документа
 */
export type Document = $Result.DefaultSelection<Prisma.$DocumentPayload>
/**
 * Model DocumentChunk
 * 2. Чанки после парсинга (content хранится ТОЛЬКО здесь!)
 */
export type DocumentChunk = $Result.DefaultSelection<Prisma.$DocumentChunkPayload>
/**
 * Model EmbeddingMetadata
 * 3. Связь с векторной БД
 */
export type EmbeddingMetadata = $Result.DefaultSelection<Prisma.$EmbeddingMetadataPayload>
/**
 * Model RagQuery
 * 4. Лог RAG запросов
 */
export type RagQuery = $Result.DefaultSelection<Prisma.$RagQueryPayload>
/**
 * Model RagResult
 * 5. Результаты retrieval
 */
export type RagResult = $Result.DefaultSelection<Prisma.$RagResultPayload>
/**
 * Model AgentRun
 * 6. Выполнение агента (reasoning loop)
 */
export type AgentRun = $Result.DefaultSelection<Prisma.$AgentRunPayload>
/**
 * Model AgentStep
 * 7. Шаги агента (для дебага)
 */
export type AgentStep = $Result.DefaultSelection<Prisma.$AgentStepPayload>
/**
 * Model Session
 * 8. Сессии пользователей
 */
export type Session = $Result.DefaultSelection<Prisma.$SessionPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Documents
 * const documents = await prisma.document.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Documents
   * const documents = await prisma.document.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.document`: Exposes CRUD operations for the **Document** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Documents
    * const documents = await prisma.document.findMany()
    * ```
    */
  get document(): Prisma.DocumentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.documentChunk`: Exposes CRUD operations for the **DocumentChunk** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DocumentChunks
    * const documentChunks = await prisma.documentChunk.findMany()
    * ```
    */
  get documentChunk(): Prisma.DocumentChunkDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.embeddingMetadata`: Exposes CRUD operations for the **EmbeddingMetadata** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more EmbeddingMetadata
    * const embeddingMetadata = await prisma.embeddingMetadata.findMany()
    * ```
    */
  get embeddingMetadata(): Prisma.EmbeddingMetadataDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.ragQuery`: Exposes CRUD operations for the **RagQuery** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RagQueries
    * const ragQueries = await prisma.ragQuery.findMany()
    * ```
    */
  get ragQuery(): Prisma.RagQueryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.ragResult`: Exposes CRUD operations for the **RagResult** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RagResults
    * const ragResults = await prisma.ragResult.findMany()
    * ```
    */
  get ragResult(): Prisma.RagResultDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.agentRun`: Exposes CRUD operations for the **AgentRun** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AgentRuns
    * const agentRuns = await prisma.agentRun.findMany()
    * ```
    */
  get agentRun(): Prisma.AgentRunDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.agentStep`: Exposes CRUD operations for the **AgentStep** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AgentSteps
    * const agentSteps = await prisma.agentStep.findMany()
    * ```
    */
  get agentStep(): Prisma.AgentStepDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.session`: Exposes CRUD operations for the **Session** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Sessions
    * const sessions = await prisma.session.findMany()
    * ```
    */
  get session(): Prisma.SessionDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.6.0
   * Query Engine version: 75cbdc1eb7150937890ad5465d861175c6624711
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Document: 'Document',
    DocumentChunk: 'DocumentChunk',
    EmbeddingMetadata: 'EmbeddingMetadata',
    RagQuery: 'RagQuery',
    RagResult: 'RagResult',
    AgentRun: 'AgentRun',
    AgentStep: 'AgentStep',
    Session: 'Session'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "document" | "documentChunk" | "embeddingMetadata" | "ragQuery" | "ragResult" | "agentRun" | "agentStep" | "session"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Document: {
        payload: Prisma.$DocumentPayload<ExtArgs>
        fields: Prisma.DocumentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DocumentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DocumentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>
          }
          findFirst: {
            args: Prisma.DocumentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DocumentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>
          }
          findMany: {
            args: Prisma.DocumentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>[]
          }
          create: {
            args: Prisma.DocumentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>
          }
          createMany: {
            args: Prisma.DocumentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DocumentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>[]
          }
          delete: {
            args: Prisma.DocumentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>
          }
          update: {
            args: Prisma.DocumentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>
          }
          deleteMany: {
            args: Prisma.DocumentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DocumentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DocumentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>[]
          }
          upsert: {
            args: Prisma.DocumentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentPayload>
          }
          aggregate: {
            args: Prisma.DocumentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDocument>
          }
          groupBy: {
            args: Prisma.DocumentGroupByArgs<ExtArgs>
            result: $Utils.Optional<DocumentGroupByOutputType>[]
          }
          count: {
            args: Prisma.DocumentCountArgs<ExtArgs>
            result: $Utils.Optional<DocumentCountAggregateOutputType> | number
          }
        }
      }
      DocumentChunk: {
        payload: Prisma.$DocumentChunkPayload<ExtArgs>
        fields: Prisma.DocumentChunkFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DocumentChunkFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentChunkPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DocumentChunkFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentChunkPayload>
          }
          findFirst: {
            args: Prisma.DocumentChunkFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentChunkPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DocumentChunkFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentChunkPayload>
          }
          findMany: {
            args: Prisma.DocumentChunkFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentChunkPayload>[]
          }
          create: {
            args: Prisma.DocumentChunkCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentChunkPayload>
          }
          createMany: {
            args: Prisma.DocumentChunkCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DocumentChunkCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentChunkPayload>[]
          }
          delete: {
            args: Prisma.DocumentChunkDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentChunkPayload>
          }
          update: {
            args: Prisma.DocumentChunkUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentChunkPayload>
          }
          deleteMany: {
            args: Prisma.DocumentChunkDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DocumentChunkUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DocumentChunkUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentChunkPayload>[]
          }
          upsert: {
            args: Prisma.DocumentChunkUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DocumentChunkPayload>
          }
          aggregate: {
            args: Prisma.DocumentChunkAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDocumentChunk>
          }
          groupBy: {
            args: Prisma.DocumentChunkGroupByArgs<ExtArgs>
            result: $Utils.Optional<DocumentChunkGroupByOutputType>[]
          }
          count: {
            args: Prisma.DocumentChunkCountArgs<ExtArgs>
            result: $Utils.Optional<DocumentChunkCountAggregateOutputType> | number
          }
        }
      }
      EmbeddingMetadata: {
        payload: Prisma.$EmbeddingMetadataPayload<ExtArgs>
        fields: Prisma.EmbeddingMetadataFieldRefs
        operations: {
          findUnique: {
            args: Prisma.EmbeddingMetadataFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmbeddingMetadataPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.EmbeddingMetadataFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmbeddingMetadataPayload>
          }
          findFirst: {
            args: Prisma.EmbeddingMetadataFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmbeddingMetadataPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.EmbeddingMetadataFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmbeddingMetadataPayload>
          }
          findMany: {
            args: Prisma.EmbeddingMetadataFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmbeddingMetadataPayload>[]
          }
          create: {
            args: Prisma.EmbeddingMetadataCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmbeddingMetadataPayload>
          }
          createMany: {
            args: Prisma.EmbeddingMetadataCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.EmbeddingMetadataCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmbeddingMetadataPayload>[]
          }
          delete: {
            args: Prisma.EmbeddingMetadataDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmbeddingMetadataPayload>
          }
          update: {
            args: Prisma.EmbeddingMetadataUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmbeddingMetadataPayload>
          }
          deleteMany: {
            args: Prisma.EmbeddingMetadataDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.EmbeddingMetadataUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.EmbeddingMetadataUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmbeddingMetadataPayload>[]
          }
          upsert: {
            args: Prisma.EmbeddingMetadataUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmbeddingMetadataPayload>
          }
          aggregate: {
            args: Prisma.EmbeddingMetadataAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEmbeddingMetadata>
          }
          groupBy: {
            args: Prisma.EmbeddingMetadataGroupByArgs<ExtArgs>
            result: $Utils.Optional<EmbeddingMetadataGroupByOutputType>[]
          }
          count: {
            args: Prisma.EmbeddingMetadataCountArgs<ExtArgs>
            result: $Utils.Optional<EmbeddingMetadataCountAggregateOutputType> | number
          }
        }
      }
      RagQuery: {
        payload: Prisma.$RagQueryPayload<ExtArgs>
        fields: Prisma.RagQueryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RagQueryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RagQueryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RagQueryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RagQueryPayload>
          }
          findFirst: {
            args: Prisma.RagQueryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RagQueryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RagQueryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RagQueryPayload>
          }
          findMany: {
            args: Prisma.RagQueryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RagQueryPayload>[]
          }
          create: {
            args: Prisma.RagQueryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RagQueryPayload>
          }
          createMany: {
            args: Prisma.RagQueryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RagQueryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RagQueryPayload>[]
          }
          delete: {
            args: Prisma.RagQueryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RagQueryPayload>
          }
          update: {
            args: Prisma.RagQueryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RagQueryPayload>
          }
          deleteMany: {
            args: Prisma.RagQueryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RagQueryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RagQueryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RagQueryPayload>[]
          }
          upsert: {
            args: Prisma.RagQueryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RagQueryPayload>
          }
          aggregate: {
            args: Prisma.RagQueryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRagQuery>
          }
          groupBy: {
            args: Prisma.RagQueryGroupByArgs<ExtArgs>
            result: $Utils.Optional<RagQueryGroupByOutputType>[]
          }
          count: {
            args: Prisma.RagQueryCountArgs<ExtArgs>
            result: $Utils.Optional<RagQueryCountAggregateOutputType> | number
          }
        }
      }
      RagResult: {
        payload: Prisma.$RagResultPayload<ExtArgs>
        fields: Prisma.RagResultFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RagResultFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RagResultPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RagResultFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RagResultPayload>
          }
          findFirst: {
            args: Prisma.RagResultFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RagResultPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RagResultFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RagResultPayload>
          }
          findMany: {
            args: Prisma.RagResultFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RagResultPayload>[]
          }
          create: {
            args: Prisma.RagResultCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RagResultPayload>
          }
          createMany: {
            args: Prisma.RagResultCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RagResultCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RagResultPayload>[]
          }
          delete: {
            args: Prisma.RagResultDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RagResultPayload>
          }
          update: {
            args: Prisma.RagResultUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RagResultPayload>
          }
          deleteMany: {
            args: Prisma.RagResultDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RagResultUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RagResultUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RagResultPayload>[]
          }
          upsert: {
            args: Prisma.RagResultUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RagResultPayload>
          }
          aggregate: {
            args: Prisma.RagResultAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRagResult>
          }
          groupBy: {
            args: Prisma.RagResultGroupByArgs<ExtArgs>
            result: $Utils.Optional<RagResultGroupByOutputType>[]
          }
          count: {
            args: Prisma.RagResultCountArgs<ExtArgs>
            result: $Utils.Optional<RagResultCountAggregateOutputType> | number
          }
        }
      }
      AgentRun: {
        payload: Prisma.$AgentRunPayload<ExtArgs>
        fields: Prisma.AgentRunFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AgentRunFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentRunPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AgentRunFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentRunPayload>
          }
          findFirst: {
            args: Prisma.AgentRunFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentRunPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AgentRunFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentRunPayload>
          }
          findMany: {
            args: Prisma.AgentRunFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentRunPayload>[]
          }
          create: {
            args: Prisma.AgentRunCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentRunPayload>
          }
          createMany: {
            args: Prisma.AgentRunCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AgentRunCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentRunPayload>[]
          }
          delete: {
            args: Prisma.AgentRunDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentRunPayload>
          }
          update: {
            args: Prisma.AgentRunUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentRunPayload>
          }
          deleteMany: {
            args: Prisma.AgentRunDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AgentRunUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AgentRunUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentRunPayload>[]
          }
          upsert: {
            args: Prisma.AgentRunUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentRunPayload>
          }
          aggregate: {
            args: Prisma.AgentRunAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAgentRun>
          }
          groupBy: {
            args: Prisma.AgentRunGroupByArgs<ExtArgs>
            result: $Utils.Optional<AgentRunGroupByOutputType>[]
          }
          count: {
            args: Prisma.AgentRunCountArgs<ExtArgs>
            result: $Utils.Optional<AgentRunCountAggregateOutputType> | number
          }
        }
      }
      AgentStep: {
        payload: Prisma.$AgentStepPayload<ExtArgs>
        fields: Prisma.AgentStepFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AgentStepFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentStepPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AgentStepFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentStepPayload>
          }
          findFirst: {
            args: Prisma.AgentStepFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentStepPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AgentStepFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentStepPayload>
          }
          findMany: {
            args: Prisma.AgentStepFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentStepPayload>[]
          }
          create: {
            args: Prisma.AgentStepCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentStepPayload>
          }
          createMany: {
            args: Prisma.AgentStepCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AgentStepCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentStepPayload>[]
          }
          delete: {
            args: Prisma.AgentStepDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentStepPayload>
          }
          update: {
            args: Prisma.AgentStepUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentStepPayload>
          }
          deleteMany: {
            args: Prisma.AgentStepDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AgentStepUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AgentStepUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentStepPayload>[]
          }
          upsert: {
            args: Prisma.AgentStepUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AgentStepPayload>
          }
          aggregate: {
            args: Prisma.AgentStepAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAgentStep>
          }
          groupBy: {
            args: Prisma.AgentStepGroupByArgs<ExtArgs>
            result: $Utils.Optional<AgentStepGroupByOutputType>[]
          }
          count: {
            args: Prisma.AgentStepCountArgs<ExtArgs>
            result: $Utils.Optional<AgentStepCountAggregateOutputType> | number
          }
        }
      }
      Session: {
        payload: Prisma.$SessionPayload<ExtArgs>
        fields: Prisma.SessionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SessionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SessionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          findFirst: {
            args: Prisma.SessionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SessionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          findMany: {
            args: Prisma.SessionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          create: {
            args: Prisma.SessionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          createMany: {
            args: Prisma.SessionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SessionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          delete: {
            args: Prisma.SessionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          update: {
            args: Prisma.SessionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          deleteMany: {
            args: Prisma.SessionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SessionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SessionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          upsert: {
            args: Prisma.SessionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          aggregate: {
            args: Prisma.SessionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSession>
          }
          groupBy: {
            args: Prisma.SessionGroupByArgs<ExtArgs>
            result: $Utils.Optional<SessionGroupByOutputType>[]
          }
          count: {
            args: Prisma.SessionCountArgs<ExtArgs>
            result: $Utils.Optional<SessionCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    document?: DocumentOmit
    documentChunk?: DocumentChunkOmit
    embeddingMetadata?: EmbeddingMetadataOmit
    ragQuery?: RagQueryOmit
    ragResult?: RagResultOmit
    agentRun?: AgentRunOmit
    agentStep?: AgentStepOmit
    session?: SessionOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type DocumentCountOutputType
   */

  export type DocumentCountOutputType = {
    chunks: number
  }

  export type DocumentCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    chunks?: boolean | DocumentCountOutputTypeCountChunksArgs
  }

  // Custom InputTypes
  /**
   * DocumentCountOutputType without action
   */
  export type DocumentCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentCountOutputType
     */
    select?: DocumentCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * DocumentCountOutputType without action
   */
  export type DocumentCountOutputTypeCountChunksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DocumentChunkWhereInput
  }


  /**
   * Count Type DocumentChunkCountOutputType
   */

  export type DocumentChunkCountOutputType = {
    rag_results: number
  }

  export type DocumentChunkCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rag_results?: boolean | DocumentChunkCountOutputTypeCountRag_resultsArgs
  }

  // Custom InputTypes
  /**
   * DocumentChunkCountOutputType without action
   */
  export type DocumentChunkCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentChunkCountOutputType
     */
    select?: DocumentChunkCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * DocumentChunkCountOutputType without action
   */
  export type DocumentChunkCountOutputTypeCountRag_resultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RagResultWhereInput
  }


  /**
   * Count Type RagQueryCountOutputType
   */

  export type RagQueryCountOutputType = {
    results: number
  }

  export type RagQueryCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    results?: boolean | RagQueryCountOutputTypeCountResultsArgs
  }

  // Custom InputTypes
  /**
   * RagQueryCountOutputType without action
   */
  export type RagQueryCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagQueryCountOutputType
     */
    select?: RagQueryCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RagQueryCountOutputType without action
   */
  export type RagQueryCountOutputTypeCountResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RagResultWhereInput
  }


  /**
   * Count Type AgentRunCountOutputType
   */

  export type AgentRunCountOutputType = {
    steps: number
  }

  export type AgentRunCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    steps?: boolean | AgentRunCountOutputTypeCountStepsArgs
  }

  // Custom InputTypes
  /**
   * AgentRunCountOutputType without action
   */
  export type AgentRunCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentRunCountOutputType
     */
    select?: AgentRunCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AgentRunCountOutputType without action
   */
  export type AgentRunCountOutputTypeCountStepsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AgentStepWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Document
   */

  export type AggregateDocument = {
    _count: DocumentCountAggregateOutputType | null
    _min: DocumentMinAggregateOutputType | null
    _max: DocumentMaxAggregateOutputType | null
  }

  export type DocumentMinAggregateOutputType = {
    id: string | null
    source: string | null
    title: string | null
    content_hash: string | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type DocumentMaxAggregateOutputType = {
    id: string | null
    source: string | null
    title: string | null
    content_hash: string | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type DocumentCountAggregateOutputType = {
    id: number
    source: number
    title: number
    content_hash: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type DocumentMinAggregateInputType = {
    id?: true
    source?: true
    title?: true
    content_hash?: true
    created_at?: true
    updated_at?: true
  }

  export type DocumentMaxAggregateInputType = {
    id?: true
    source?: true
    title?: true
    content_hash?: true
    created_at?: true
    updated_at?: true
  }

  export type DocumentCountAggregateInputType = {
    id?: true
    source?: true
    title?: true
    content_hash?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type DocumentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Document to aggregate.
     */
    where?: DocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Documents to fetch.
     */
    orderBy?: DocumentOrderByWithRelationInput | DocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Documents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Documents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Documents
    **/
    _count?: true | DocumentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DocumentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DocumentMaxAggregateInputType
  }

  export type GetDocumentAggregateType<T extends DocumentAggregateArgs> = {
        [P in keyof T & keyof AggregateDocument]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDocument[P]>
      : GetScalarType<T[P], AggregateDocument[P]>
  }




  export type DocumentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DocumentWhereInput
    orderBy?: DocumentOrderByWithAggregationInput | DocumentOrderByWithAggregationInput[]
    by: DocumentScalarFieldEnum[] | DocumentScalarFieldEnum
    having?: DocumentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DocumentCountAggregateInputType | true
    _min?: DocumentMinAggregateInputType
    _max?: DocumentMaxAggregateInputType
  }

  export type DocumentGroupByOutputType = {
    id: string
    source: string
    title: string
    content_hash: string
    created_at: Date
    updated_at: Date
    _count: DocumentCountAggregateOutputType | null
    _min: DocumentMinAggregateOutputType | null
    _max: DocumentMaxAggregateOutputType | null
  }

  type GetDocumentGroupByPayload<T extends DocumentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DocumentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DocumentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DocumentGroupByOutputType[P]>
            : GetScalarType<T[P], DocumentGroupByOutputType[P]>
        }
      >
    >


  export type DocumentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    source?: boolean
    title?: boolean
    content_hash?: boolean
    created_at?: boolean
    updated_at?: boolean
    chunks?: boolean | Document$chunksArgs<ExtArgs>
    _count?: boolean | DocumentCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["document"]>

  export type DocumentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    source?: boolean
    title?: boolean
    content_hash?: boolean
    created_at?: boolean
    updated_at?: boolean
  }, ExtArgs["result"]["document"]>

  export type DocumentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    source?: boolean
    title?: boolean
    content_hash?: boolean
    created_at?: boolean
    updated_at?: boolean
  }, ExtArgs["result"]["document"]>

  export type DocumentSelectScalar = {
    id?: boolean
    source?: boolean
    title?: boolean
    content_hash?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type DocumentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "source" | "title" | "content_hash" | "created_at" | "updated_at", ExtArgs["result"]["document"]>
  export type DocumentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    chunks?: boolean | Document$chunksArgs<ExtArgs>
    _count?: boolean | DocumentCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type DocumentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type DocumentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $DocumentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Document"
    objects: {
      chunks: Prisma.$DocumentChunkPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      source: string
      title: string
      content_hash: string
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["document"]>
    composites: {}
  }

  type DocumentGetPayload<S extends boolean | null | undefined | DocumentDefaultArgs> = $Result.GetResult<Prisma.$DocumentPayload, S>

  type DocumentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DocumentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DocumentCountAggregateInputType | true
    }

  export interface DocumentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Document'], meta: { name: 'Document' } }
    /**
     * Find zero or one Document that matches the filter.
     * @param {DocumentFindUniqueArgs} args - Arguments to find a Document
     * @example
     * // Get one Document
     * const document = await prisma.document.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DocumentFindUniqueArgs>(args: SelectSubset<T, DocumentFindUniqueArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Document that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DocumentFindUniqueOrThrowArgs} args - Arguments to find a Document
     * @example
     * // Get one Document
     * const document = await prisma.document.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DocumentFindUniqueOrThrowArgs>(args: SelectSubset<T, DocumentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Document that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentFindFirstArgs} args - Arguments to find a Document
     * @example
     * // Get one Document
     * const document = await prisma.document.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DocumentFindFirstArgs>(args?: SelectSubset<T, DocumentFindFirstArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Document that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentFindFirstOrThrowArgs} args - Arguments to find a Document
     * @example
     * // Get one Document
     * const document = await prisma.document.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DocumentFindFirstOrThrowArgs>(args?: SelectSubset<T, DocumentFindFirstOrThrowArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Documents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Documents
     * const documents = await prisma.document.findMany()
     * 
     * // Get first 10 Documents
     * const documents = await prisma.document.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const documentWithIdOnly = await prisma.document.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DocumentFindManyArgs>(args?: SelectSubset<T, DocumentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Document.
     * @param {DocumentCreateArgs} args - Arguments to create a Document.
     * @example
     * // Create one Document
     * const Document = await prisma.document.create({
     *   data: {
     *     // ... data to create a Document
     *   }
     * })
     * 
     */
    create<T extends DocumentCreateArgs>(args: SelectSubset<T, DocumentCreateArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Documents.
     * @param {DocumentCreateManyArgs} args - Arguments to create many Documents.
     * @example
     * // Create many Documents
     * const document = await prisma.document.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DocumentCreateManyArgs>(args?: SelectSubset<T, DocumentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Documents and returns the data saved in the database.
     * @param {DocumentCreateManyAndReturnArgs} args - Arguments to create many Documents.
     * @example
     * // Create many Documents
     * const document = await prisma.document.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Documents and only return the `id`
     * const documentWithIdOnly = await prisma.document.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DocumentCreateManyAndReturnArgs>(args?: SelectSubset<T, DocumentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Document.
     * @param {DocumentDeleteArgs} args - Arguments to delete one Document.
     * @example
     * // Delete one Document
     * const Document = await prisma.document.delete({
     *   where: {
     *     // ... filter to delete one Document
     *   }
     * })
     * 
     */
    delete<T extends DocumentDeleteArgs>(args: SelectSubset<T, DocumentDeleteArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Document.
     * @param {DocumentUpdateArgs} args - Arguments to update one Document.
     * @example
     * // Update one Document
     * const document = await prisma.document.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DocumentUpdateArgs>(args: SelectSubset<T, DocumentUpdateArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Documents.
     * @param {DocumentDeleteManyArgs} args - Arguments to filter Documents to delete.
     * @example
     * // Delete a few Documents
     * const { count } = await prisma.document.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DocumentDeleteManyArgs>(args?: SelectSubset<T, DocumentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Documents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Documents
     * const document = await prisma.document.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DocumentUpdateManyArgs>(args: SelectSubset<T, DocumentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Documents and returns the data updated in the database.
     * @param {DocumentUpdateManyAndReturnArgs} args - Arguments to update many Documents.
     * @example
     * // Update many Documents
     * const document = await prisma.document.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Documents and only return the `id`
     * const documentWithIdOnly = await prisma.document.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DocumentUpdateManyAndReturnArgs>(args: SelectSubset<T, DocumentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Document.
     * @param {DocumentUpsertArgs} args - Arguments to update or create a Document.
     * @example
     * // Update or create a Document
     * const document = await prisma.document.upsert({
     *   create: {
     *     // ... data to create a Document
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Document we want to update
     *   }
     * })
     */
    upsert<T extends DocumentUpsertArgs>(args: SelectSubset<T, DocumentUpsertArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Documents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentCountArgs} args - Arguments to filter Documents to count.
     * @example
     * // Count the number of Documents
     * const count = await prisma.document.count({
     *   where: {
     *     // ... the filter for the Documents we want to count
     *   }
     * })
    **/
    count<T extends DocumentCountArgs>(
      args?: Subset<T, DocumentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DocumentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Document.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DocumentAggregateArgs>(args: Subset<T, DocumentAggregateArgs>): Prisma.PrismaPromise<GetDocumentAggregateType<T>>

    /**
     * Group by Document.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DocumentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DocumentGroupByArgs['orderBy'] }
        : { orderBy?: DocumentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DocumentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDocumentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Document model
   */
  readonly fields: DocumentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Document.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DocumentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    chunks<T extends Document$chunksArgs<ExtArgs> = {}>(args?: Subset<T, Document$chunksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentChunkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Document model
   */
  interface DocumentFieldRefs {
    readonly id: FieldRef<"Document", 'String'>
    readonly source: FieldRef<"Document", 'String'>
    readonly title: FieldRef<"Document", 'String'>
    readonly content_hash: FieldRef<"Document", 'String'>
    readonly created_at: FieldRef<"Document", 'DateTime'>
    readonly updated_at: FieldRef<"Document", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Document findUnique
   */
  export type DocumentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * Filter, which Document to fetch.
     */
    where: DocumentWhereUniqueInput
  }

  /**
   * Document findUniqueOrThrow
   */
  export type DocumentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * Filter, which Document to fetch.
     */
    where: DocumentWhereUniqueInput
  }

  /**
   * Document findFirst
   */
  export type DocumentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * Filter, which Document to fetch.
     */
    where?: DocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Documents to fetch.
     */
    orderBy?: DocumentOrderByWithRelationInput | DocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Documents.
     */
    cursor?: DocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Documents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Documents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Documents.
     */
    distinct?: DocumentScalarFieldEnum | DocumentScalarFieldEnum[]
  }

  /**
   * Document findFirstOrThrow
   */
  export type DocumentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * Filter, which Document to fetch.
     */
    where?: DocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Documents to fetch.
     */
    orderBy?: DocumentOrderByWithRelationInput | DocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Documents.
     */
    cursor?: DocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Documents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Documents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Documents.
     */
    distinct?: DocumentScalarFieldEnum | DocumentScalarFieldEnum[]
  }

  /**
   * Document findMany
   */
  export type DocumentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * Filter, which Documents to fetch.
     */
    where?: DocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Documents to fetch.
     */
    orderBy?: DocumentOrderByWithRelationInput | DocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Documents.
     */
    cursor?: DocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Documents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Documents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Documents.
     */
    distinct?: DocumentScalarFieldEnum | DocumentScalarFieldEnum[]
  }

  /**
   * Document create
   */
  export type DocumentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * The data needed to create a Document.
     */
    data: XOR<DocumentCreateInput, DocumentUncheckedCreateInput>
  }

  /**
   * Document createMany
   */
  export type DocumentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Documents.
     */
    data: DocumentCreateManyInput | DocumentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Document createManyAndReturn
   */
  export type DocumentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * The data used to create many Documents.
     */
    data: DocumentCreateManyInput | DocumentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Document update
   */
  export type DocumentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * The data needed to update a Document.
     */
    data: XOR<DocumentUpdateInput, DocumentUncheckedUpdateInput>
    /**
     * Choose, which Document to update.
     */
    where: DocumentWhereUniqueInput
  }

  /**
   * Document updateMany
   */
  export type DocumentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Documents.
     */
    data: XOR<DocumentUpdateManyMutationInput, DocumentUncheckedUpdateManyInput>
    /**
     * Filter which Documents to update
     */
    where?: DocumentWhereInput
    /**
     * Limit how many Documents to update.
     */
    limit?: number
  }

  /**
   * Document updateManyAndReturn
   */
  export type DocumentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * The data used to update Documents.
     */
    data: XOR<DocumentUpdateManyMutationInput, DocumentUncheckedUpdateManyInput>
    /**
     * Filter which Documents to update
     */
    where?: DocumentWhereInput
    /**
     * Limit how many Documents to update.
     */
    limit?: number
  }

  /**
   * Document upsert
   */
  export type DocumentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * The filter to search for the Document to update in case it exists.
     */
    where: DocumentWhereUniqueInput
    /**
     * In case the Document found by the `where` argument doesn't exist, create a new Document with this data.
     */
    create: XOR<DocumentCreateInput, DocumentUncheckedCreateInput>
    /**
     * In case the Document was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DocumentUpdateInput, DocumentUncheckedUpdateInput>
  }

  /**
   * Document delete
   */
  export type DocumentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
    /**
     * Filter which Document to delete.
     */
    where: DocumentWhereUniqueInput
  }

  /**
   * Document deleteMany
   */
  export type DocumentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Documents to delete
     */
    where?: DocumentWhereInput
    /**
     * Limit how many Documents to delete.
     */
    limit?: number
  }

  /**
   * Document.chunks
   */
  export type Document$chunksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentChunk
     */
    select?: DocumentChunkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentChunk
     */
    omit?: DocumentChunkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentChunkInclude<ExtArgs> | null
    where?: DocumentChunkWhereInput
    orderBy?: DocumentChunkOrderByWithRelationInput | DocumentChunkOrderByWithRelationInput[]
    cursor?: DocumentChunkWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DocumentChunkScalarFieldEnum | DocumentChunkScalarFieldEnum[]
  }

  /**
   * Document without action
   */
  export type DocumentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Document
     */
    select?: DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Document
     */
    omit?: DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentInclude<ExtArgs> | null
  }


  /**
   * Model DocumentChunk
   */

  export type AggregateDocumentChunk = {
    _count: DocumentChunkCountAggregateOutputType | null
    _avg: DocumentChunkAvgAggregateOutputType | null
    _sum: DocumentChunkSumAggregateOutputType | null
    _min: DocumentChunkMinAggregateOutputType | null
    _max: DocumentChunkMaxAggregateOutputType | null
  }

  export type DocumentChunkAvgAggregateOutputType = {
    chunk_index: number | null
    token_count: number | null
  }

  export type DocumentChunkSumAggregateOutputType = {
    chunk_index: number | null
    token_count: number | null
  }

  export type DocumentChunkMinAggregateOutputType = {
    id: string | null
    document_id: string | null
    chunk_index: number | null
    content: string | null
    token_count: number | null
    embedding_id: string | null
    created_at: Date | null
  }

  export type DocumentChunkMaxAggregateOutputType = {
    id: string | null
    document_id: string | null
    chunk_index: number | null
    content: string | null
    token_count: number | null
    embedding_id: string | null
    created_at: Date | null
  }

  export type DocumentChunkCountAggregateOutputType = {
    id: number
    document_id: number
    chunk_index: number
    content: number
    token_count: number
    embedding_id: number
    metadata: number
    created_at: number
    _all: number
  }


  export type DocumentChunkAvgAggregateInputType = {
    chunk_index?: true
    token_count?: true
  }

  export type DocumentChunkSumAggregateInputType = {
    chunk_index?: true
    token_count?: true
  }

  export type DocumentChunkMinAggregateInputType = {
    id?: true
    document_id?: true
    chunk_index?: true
    content?: true
    token_count?: true
    embedding_id?: true
    created_at?: true
  }

  export type DocumentChunkMaxAggregateInputType = {
    id?: true
    document_id?: true
    chunk_index?: true
    content?: true
    token_count?: true
    embedding_id?: true
    created_at?: true
  }

  export type DocumentChunkCountAggregateInputType = {
    id?: true
    document_id?: true
    chunk_index?: true
    content?: true
    token_count?: true
    embedding_id?: true
    metadata?: true
    created_at?: true
    _all?: true
  }

  export type DocumentChunkAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DocumentChunk to aggregate.
     */
    where?: DocumentChunkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DocumentChunks to fetch.
     */
    orderBy?: DocumentChunkOrderByWithRelationInput | DocumentChunkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DocumentChunkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DocumentChunks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DocumentChunks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DocumentChunks
    **/
    _count?: true | DocumentChunkCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DocumentChunkAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DocumentChunkSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DocumentChunkMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DocumentChunkMaxAggregateInputType
  }

  export type GetDocumentChunkAggregateType<T extends DocumentChunkAggregateArgs> = {
        [P in keyof T & keyof AggregateDocumentChunk]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDocumentChunk[P]>
      : GetScalarType<T[P], AggregateDocumentChunk[P]>
  }




  export type DocumentChunkGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DocumentChunkWhereInput
    orderBy?: DocumentChunkOrderByWithAggregationInput | DocumentChunkOrderByWithAggregationInput[]
    by: DocumentChunkScalarFieldEnum[] | DocumentChunkScalarFieldEnum
    having?: DocumentChunkScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DocumentChunkCountAggregateInputType | true
    _avg?: DocumentChunkAvgAggregateInputType
    _sum?: DocumentChunkSumAggregateInputType
    _min?: DocumentChunkMinAggregateInputType
    _max?: DocumentChunkMaxAggregateInputType
  }

  export type DocumentChunkGroupByOutputType = {
    id: string
    document_id: string
    chunk_index: number
    content: string
    token_count: number
    embedding_id: string | null
    metadata: JsonValue | null
    created_at: Date
    _count: DocumentChunkCountAggregateOutputType | null
    _avg: DocumentChunkAvgAggregateOutputType | null
    _sum: DocumentChunkSumAggregateOutputType | null
    _min: DocumentChunkMinAggregateOutputType | null
    _max: DocumentChunkMaxAggregateOutputType | null
  }

  type GetDocumentChunkGroupByPayload<T extends DocumentChunkGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DocumentChunkGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DocumentChunkGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DocumentChunkGroupByOutputType[P]>
            : GetScalarType<T[P], DocumentChunkGroupByOutputType[P]>
        }
      >
    >


  export type DocumentChunkSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    document_id?: boolean
    chunk_index?: boolean
    content?: boolean
    token_count?: boolean
    embedding_id?: boolean
    metadata?: boolean
    created_at?: boolean
    document?: boolean | DocumentDefaultArgs<ExtArgs>
    embedding_metadata?: boolean | DocumentChunk$embedding_metadataArgs<ExtArgs>
    rag_results?: boolean | DocumentChunk$rag_resultsArgs<ExtArgs>
    _count?: boolean | DocumentChunkCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["documentChunk"]>

  export type DocumentChunkSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    document_id?: boolean
    chunk_index?: boolean
    content?: boolean
    token_count?: boolean
    embedding_id?: boolean
    metadata?: boolean
    created_at?: boolean
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["documentChunk"]>

  export type DocumentChunkSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    document_id?: boolean
    chunk_index?: boolean
    content?: boolean
    token_count?: boolean
    embedding_id?: boolean
    metadata?: boolean
    created_at?: boolean
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["documentChunk"]>

  export type DocumentChunkSelectScalar = {
    id?: boolean
    document_id?: boolean
    chunk_index?: boolean
    content?: boolean
    token_count?: boolean
    embedding_id?: boolean
    metadata?: boolean
    created_at?: boolean
  }

  export type DocumentChunkOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "document_id" | "chunk_index" | "content" | "token_count" | "embedding_id" | "metadata" | "created_at", ExtArgs["result"]["documentChunk"]>
  export type DocumentChunkInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    document?: boolean | DocumentDefaultArgs<ExtArgs>
    embedding_metadata?: boolean | DocumentChunk$embedding_metadataArgs<ExtArgs>
    rag_results?: boolean | DocumentChunk$rag_resultsArgs<ExtArgs>
    _count?: boolean | DocumentChunkCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type DocumentChunkIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }
  export type DocumentChunkIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    document?: boolean | DocumentDefaultArgs<ExtArgs>
  }

  export type $DocumentChunkPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DocumentChunk"
    objects: {
      document: Prisma.$DocumentPayload<ExtArgs>
      embedding_metadata: Prisma.$EmbeddingMetadataPayload<ExtArgs> | null
      rag_results: Prisma.$RagResultPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      document_id: string
      chunk_index: number
      content: string
      token_count: number
      embedding_id: string | null
      metadata: Prisma.JsonValue | null
      created_at: Date
    }, ExtArgs["result"]["documentChunk"]>
    composites: {}
  }

  type DocumentChunkGetPayload<S extends boolean | null | undefined | DocumentChunkDefaultArgs> = $Result.GetResult<Prisma.$DocumentChunkPayload, S>

  type DocumentChunkCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DocumentChunkFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DocumentChunkCountAggregateInputType | true
    }

  export interface DocumentChunkDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DocumentChunk'], meta: { name: 'DocumentChunk' } }
    /**
     * Find zero or one DocumentChunk that matches the filter.
     * @param {DocumentChunkFindUniqueArgs} args - Arguments to find a DocumentChunk
     * @example
     * // Get one DocumentChunk
     * const documentChunk = await prisma.documentChunk.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DocumentChunkFindUniqueArgs>(args: SelectSubset<T, DocumentChunkFindUniqueArgs<ExtArgs>>): Prisma__DocumentChunkClient<$Result.GetResult<Prisma.$DocumentChunkPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DocumentChunk that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DocumentChunkFindUniqueOrThrowArgs} args - Arguments to find a DocumentChunk
     * @example
     * // Get one DocumentChunk
     * const documentChunk = await prisma.documentChunk.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DocumentChunkFindUniqueOrThrowArgs>(args: SelectSubset<T, DocumentChunkFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DocumentChunkClient<$Result.GetResult<Prisma.$DocumentChunkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DocumentChunk that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentChunkFindFirstArgs} args - Arguments to find a DocumentChunk
     * @example
     * // Get one DocumentChunk
     * const documentChunk = await prisma.documentChunk.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DocumentChunkFindFirstArgs>(args?: SelectSubset<T, DocumentChunkFindFirstArgs<ExtArgs>>): Prisma__DocumentChunkClient<$Result.GetResult<Prisma.$DocumentChunkPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DocumentChunk that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentChunkFindFirstOrThrowArgs} args - Arguments to find a DocumentChunk
     * @example
     * // Get one DocumentChunk
     * const documentChunk = await prisma.documentChunk.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DocumentChunkFindFirstOrThrowArgs>(args?: SelectSubset<T, DocumentChunkFindFirstOrThrowArgs<ExtArgs>>): Prisma__DocumentChunkClient<$Result.GetResult<Prisma.$DocumentChunkPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DocumentChunks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentChunkFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DocumentChunks
     * const documentChunks = await prisma.documentChunk.findMany()
     * 
     * // Get first 10 DocumentChunks
     * const documentChunks = await prisma.documentChunk.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const documentChunkWithIdOnly = await prisma.documentChunk.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DocumentChunkFindManyArgs>(args?: SelectSubset<T, DocumentChunkFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentChunkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DocumentChunk.
     * @param {DocumentChunkCreateArgs} args - Arguments to create a DocumentChunk.
     * @example
     * // Create one DocumentChunk
     * const DocumentChunk = await prisma.documentChunk.create({
     *   data: {
     *     // ... data to create a DocumentChunk
     *   }
     * })
     * 
     */
    create<T extends DocumentChunkCreateArgs>(args: SelectSubset<T, DocumentChunkCreateArgs<ExtArgs>>): Prisma__DocumentChunkClient<$Result.GetResult<Prisma.$DocumentChunkPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DocumentChunks.
     * @param {DocumentChunkCreateManyArgs} args - Arguments to create many DocumentChunks.
     * @example
     * // Create many DocumentChunks
     * const documentChunk = await prisma.documentChunk.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DocumentChunkCreateManyArgs>(args?: SelectSubset<T, DocumentChunkCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DocumentChunks and returns the data saved in the database.
     * @param {DocumentChunkCreateManyAndReturnArgs} args - Arguments to create many DocumentChunks.
     * @example
     * // Create many DocumentChunks
     * const documentChunk = await prisma.documentChunk.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DocumentChunks and only return the `id`
     * const documentChunkWithIdOnly = await prisma.documentChunk.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DocumentChunkCreateManyAndReturnArgs>(args?: SelectSubset<T, DocumentChunkCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentChunkPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DocumentChunk.
     * @param {DocumentChunkDeleteArgs} args - Arguments to delete one DocumentChunk.
     * @example
     * // Delete one DocumentChunk
     * const DocumentChunk = await prisma.documentChunk.delete({
     *   where: {
     *     // ... filter to delete one DocumentChunk
     *   }
     * })
     * 
     */
    delete<T extends DocumentChunkDeleteArgs>(args: SelectSubset<T, DocumentChunkDeleteArgs<ExtArgs>>): Prisma__DocumentChunkClient<$Result.GetResult<Prisma.$DocumentChunkPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DocumentChunk.
     * @param {DocumentChunkUpdateArgs} args - Arguments to update one DocumentChunk.
     * @example
     * // Update one DocumentChunk
     * const documentChunk = await prisma.documentChunk.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DocumentChunkUpdateArgs>(args: SelectSubset<T, DocumentChunkUpdateArgs<ExtArgs>>): Prisma__DocumentChunkClient<$Result.GetResult<Prisma.$DocumentChunkPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DocumentChunks.
     * @param {DocumentChunkDeleteManyArgs} args - Arguments to filter DocumentChunks to delete.
     * @example
     * // Delete a few DocumentChunks
     * const { count } = await prisma.documentChunk.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DocumentChunkDeleteManyArgs>(args?: SelectSubset<T, DocumentChunkDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DocumentChunks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentChunkUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DocumentChunks
     * const documentChunk = await prisma.documentChunk.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DocumentChunkUpdateManyArgs>(args: SelectSubset<T, DocumentChunkUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DocumentChunks and returns the data updated in the database.
     * @param {DocumentChunkUpdateManyAndReturnArgs} args - Arguments to update many DocumentChunks.
     * @example
     * // Update many DocumentChunks
     * const documentChunk = await prisma.documentChunk.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DocumentChunks and only return the `id`
     * const documentChunkWithIdOnly = await prisma.documentChunk.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DocumentChunkUpdateManyAndReturnArgs>(args: SelectSubset<T, DocumentChunkUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DocumentChunkPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DocumentChunk.
     * @param {DocumentChunkUpsertArgs} args - Arguments to update or create a DocumentChunk.
     * @example
     * // Update or create a DocumentChunk
     * const documentChunk = await prisma.documentChunk.upsert({
     *   create: {
     *     // ... data to create a DocumentChunk
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DocumentChunk we want to update
     *   }
     * })
     */
    upsert<T extends DocumentChunkUpsertArgs>(args: SelectSubset<T, DocumentChunkUpsertArgs<ExtArgs>>): Prisma__DocumentChunkClient<$Result.GetResult<Prisma.$DocumentChunkPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DocumentChunks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentChunkCountArgs} args - Arguments to filter DocumentChunks to count.
     * @example
     * // Count the number of DocumentChunks
     * const count = await prisma.documentChunk.count({
     *   where: {
     *     // ... the filter for the DocumentChunks we want to count
     *   }
     * })
    **/
    count<T extends DocumentChunkCountArgs>(
      args?: Subset<T, DocumentChunkCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DocumentChunkCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DocumentChunk.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentChunkAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DocumentChunkAggregateArgs>(args: Subset<T, DocumentChunkAggregateArgs>): Prisma.PrismaPromise<GetDocumentChunkAggregateType<T>>

    /**
     * Group by DocumentChunk.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DocumentChunkGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DocumentChunkGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DocumentChunkGroupByArgs['orderBy'] }
        : { orderBy?: DocumentChunkGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DocumentChunkGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDocumentChunkGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DocumentChunk model
   */
  readonly fields: DocumentChunkFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DocumentChunk.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DocumentChunkClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    document<T extends DocumentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DocumentDefaultArgs<ExtArgs>>): Prisma__DocumentClient<$Result.GetResult<Prisma.$DocumentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    embedding_metadata<T extends DocumentChunk$embedding_metadataArgs<ExtArgs> = {}>(args?: Subset<T, DocumentChunk$embedding_metadataArgs<ExtArgs>>): Prisma__EmbeddingMetadataClient<$Result.GetResult<Prisma.$EmbeddingMetadataPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    rag_results<T extends DocumentChunk$rag_resultsArgs<ExtArgs> = {}>(args?: Subset<T, DocumentChunk$rag_resultsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RagResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the DocumentChunk model
   */
  interface DocumentChunkFieldRefs {
    readonly id: FieldRef<"DocumentChunk", 'String'>
    readonly document_id: FieldRef<"DocumentChunk", 'String'>
    readonly chunk_index: FieldRef<"DocumentChunk", 'Int'>
    readonly content: FieldRef<"DocumentChunk", 'String'>
    readonly token_count: FieldRef<"DocumentChunk", 'Int'>
    readonly embedding_id: FieldRef<"DocumentChunk", 'String'>
    readonly metadata: FieldRef<"DocumentChunk", 'Json'>
    readonly created_at: FieldRef<"DocumentChunk", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * DocumentChunk findUnique
   */
  export type DocumentChunkFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentChunk
     */
    select?: DocumentChunkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentChunk
     */
    omit?: DocumentChunkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentChunkInclude<ExtArgs> | null
    /**
     * Filter, which DocumentChunk to fetch.
     */
    where: DocumentChunkWhereUniqueInput
  }

  /**
   * DocumentChunk findUniqueOrThrow
   */
  export type DocumentChunkFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentChunk
     */
    select?: DocumentChunkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentChunk
     */
    omit?: DocumentChunkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentChunkInclude<ExtArgs> | null
    /**
     * Filter, which DocumentChunk to fetch.
     */
    where: DocumentChunkWhereUniqueInput
  }

  /**
   * DocumentChunk findFirst
   */
  export type DocumentChunkFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentChunk
     */
    select?: DocumentChunkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentChunk
     */
    omit?: DocumentChunkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentChunkInclude<ExtArgs> | null
    /**
     * Filter, which DocumentChunk to fetch.
     */
    where?: DocumentChunkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DocumentChunks to fetch.
     */
    orderBy?: DocumentChunkOrderByWithRelationInput | DocumentChunkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DocumentChunks.
     */
    cursor?: DocumentChunkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DocumentChunks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DocumentChunks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DocumentChunks.
     */
    distinct?: DocumentChunkScalarFieldEnum | DocumentChunkScalarFieldEnum[]
  }

  /**
   * DocumentChunk findFirstOrThrow
   */
  export type DocumentChunkFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentChunk
     */
    select?: DocumentChunkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentChunk
     */
    omit?: DocumentChunkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentChunkInclude<ExtArgs> | null
    /**
     * Filter, which DocumentChunk to fetch.
     */
    where?: DocumentChunkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DocumentChunks to fetch.
     */
    orderBy?: DocumentChunkOrderByWithRelationInput | DocumentChunkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DocumentChunks.
     */
    cursor?: DocumentChunkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DocumentChunks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DocumentChunks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DocumentChunks.
     */
    distinct?: DocumentChunkScalarFieldEnum | DocumentChunkScalarFieldEnum[]
  }

  /**
   * DocumentChunk findMany
   */
  export type DocumentChunkFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentChunk
     */
    select?: DocumentChunkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentChunk
     */
    omit?: DocumentChunkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentChunkInclude<ExtArgs> | null
    /**
     * Filter, which DocumentChunks to fetch.
     */
    where?: DocumentChunkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DocumentChunks to fetch.
     */
    orderBy?: DocumentChunkOrderByWithRelationInput | DocumentChunkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DocumentChunks.
     */
    cursor?: DocumentChunkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DocumentChunks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DocumentChunks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DocumentChunks.
     */
    distinct?: DocumentChunkScalarFieldEnum | DocumentChunkScalarFieldEnum[]
  }

  /**
   * DocumentChunk create
   */
  export type DocumentChunkCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentChunk
     */
    select?: DocumentChunkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentChunk
     */
    omit?: DocumentChunkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentChunkInclude<ExtArgs> | null
    /**
     * The data needed to create a DocumentChunk.
     */
    data: XOR<DocumentChunkCreateInput, DocumentChunkUncheckedCreateInput>
  }

  /**
   * DocumentChunk createMany
   */
  export type DocumentChunkCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DocumentChunks.
     */
    data: DocumentChunkCreateManyInput | DocumentChunkCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DocumentChunk createManyAndReturn
   */
  export type DocumentChunkCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentChunk
     */
    select?: DocumentChunkSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentChunk
     */
    omit?: DocumentChunkOmit<ExtArgs> | null
    /**
     * The data used to create many DocumentChunks.
     */
    data: DocumentChunkCreateManyInput | DocumentChunkCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentChunkIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * DocumentChunk update
   */
  export type DocumentChunkUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentChunk
     */
    select?: DocumentChunkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentChunk
     */
    omit?: DocumentChunkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentChunkInclude<ExtArgs> | null
    /**
     * The data needed to update a DocumentChunk.
     */
    data: XOR<DocumentChunkUpdateInput, DocumentChunkUncheckedUpdateInput>
    /**
     * Choose, which DocumentChunk to update.
     */
    where: DocumentChunkWhereUniqueInput
  }

  /**
   * DocumentChunk updateMany
   */
  export type DocumentChunkUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DocumentChunks.
     */
    data: XOR<DocumentChunkUpdateManyMutationInput, DocumentChunkUncheckedUpdateManyInput>
    /**
     * Filter which DocumentChunks to update
     */
    where?: DocumentChunkWhereInput
    /**
     * Limit how many DocumentChunks to update.
     */
    limit?: number
  }

  /**
   * DocumentChunk updateManyAndReturn
   */
  export type DocumentChunkUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentChunk
     */
    select?: DocumentChunkSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentChunk
     */
    omit?: DocumentChunkOmit<ExtArgs> | null
    /**
     * The data used to update DocumentChunks.
     */
    data: XOR<DocumentChunkUpdateManyMutationInput, DocumentChunkUncheckedUpdateManyInput>
    /**
     * Filter which DocumentChunks to update
     */
    where?: DocumentChunkWhereInput
    /**
     * Limit how many DocumentChunks to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentChunkIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * DocumentChunk upsert
   */
  export type DocumentChunkUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentChunk
     */
    select?: DocumentChunkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentChunk
     */
    omit?: DocumentChunkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentChunkInclude<ExtArgs> | null
    /**
     * The filter to search for the DocumentChunk to update in case it exists.
     */
    where: DocumentChunkWhereUniqueInput
    /**
     * In case the DocumentChunk found by the `where` argument doesn't exist, create a new DocumentChunk with this data.
     */
    create: XOR<DocumentChunkCreateInput, DocumentChunkUncheckedCreateInput>
    /**
     * In case the DocumentChunk was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DocumentChunkUpdateInput, DocumentChunkUncheckedUpdateInput>
  }

  /**
   * DocumentChunk delete
   */
  export type DocumentChunkDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentChunk
     */
    select?: DocumentChunkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentChunk
     */
    omit?: DocumentChunkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentChunkInclude<ExtArgs> | null
    /**
     * Filter which DocumentChunk to delete.
     */
    where: DocumentChunkWhereUniqueInput
  }

  /**
   * DocumentChunk deleteMany
   */
  export type DocumentChunkDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DocumentChunks to delete
     */
    where?: DocumentChunkWhereInput
    /**
     * Limit how many DocumentChunks to delete.
     */
    limit?: number
  }

  /**
   * DocumentChunk.embedding_metadata
   */
  export type DocumentChunk$embedding_metadataArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmbeddingMetadata
     */
    select?: EmbeddingMetadataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmbeddingMetadata
     */
    omit?: EmbeddingMetadataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmbeddingMetadataInclude<ExtArgs> | null
    where?: EmbeddingMetadataWhereInput
  }

  /**
   * DocumentChunk.rag_results
   */
  export type DocumentChunk$rag_resultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagResult
     */
    select?: RagResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RagResult
     */
    omit?: RagResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RagResultInclude<ExtArgs> | null
    where?: RagResultWhereInput
    orderBy?: RagResultOrderByWithRelationInput | RagResultOrderByWithRelationInput[]
    cursor?: RagResultWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RagResultScalarFieldEnum | RagResultScalarFieldEnum[]
  }

  /**
   * DocumentChunk without action
   */
  export type DocumentChunkDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DocumentChunk
     */
    select?: DocumentChunkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DocumentChunk
     */
    omit?: DocumentChunkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DocumentChunkInclude<ExtArgs> | null
  }


  /**
   * Model EmbeddingMetadata
   */

  export type AggregateEmbeddingMetadata = {
    _count: EmbeddingMetadataCountAggregateOutputType | null
    _min: EmbeddingMetadataMinAggregateOutputType | null
    _max: EmbeddingMetadataMaxAggregateOutputType | null
  }

  export type EmbeddingMetadataMinAggregateOutputType = {
    id: string | null
    chunk_id: string | null
    vector_db_id: string | null
    model: string | null
    created_at: Date | null
  }

  export type EmbeddingMetadataMaxAggregateOutputType = {
    id: string | null
    chunk_id: string | null
    vector_db_id: string | null
    model: string | null
    created_at: Date | null
  }

  export type EmbeddingMetadataCountAggregateOutputType = {
    id: number
    chunk_id: number
    vector_db_id: number
    model: number
    created_at: number
    _all: number
  }


  export type EmbeddingMetadataMinAggregateInputType = {
    id?: true
    chunk_id?: true
    vector_db_id?: true
    model?: true
    created_at?: true
  }

  export type EmbeddingMetadataMaxAggregateInputType = {
    id?: true
    chunk_id?: true
    vector_db_id?: true
    model?: true
    created_at?: true
  }

  export type EmbeddingMetadataCountAggregateInputType = {
    id?: true
    chunk_id?: true
    vector_db_id?: true
    model?: true
    created_at?: true
    _all?: true
  }

  export type EmbeddingMetadataAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EmbeddingMetadata to aggregate.
     */
    where?: EmbeddingMetadataWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EmbeddingMetadata to fetch.
     */
    orderBy?: EmbeddingMetadataOrderByWithRelationInput | EmbeddingMetadataOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: EmbeddingMetadataWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EmbeddingMetadata from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EmbeddingMetadata.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned EmbeddingMetadata
    **/
    _count?: true | EmbeddingMetadataCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EmbeddingMetadataMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EmbeddingMetadataMaxAggregateInputType
  }

  export type GetEmbeddingMetadataAggregateType<T extends EmbeddingMetadataAggregateArgs> = {
        [P in keyof T & keyof AggregateEmbeddingMetadata]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEmbeddingMetadata[P]>
      : GetScalarType<T[P], AggregateEmbeddingMetadata[P]>
  }




  export type EmbeddingMetadataGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EmbeddingMetadataWhereInput
    orderBy?: EmbeddingMetadataOrderByWithAggregationInput | EmbeddingMetadataOrderByWithAggregationInput[]
    by: EmbeddingMetadataScalarFieldEnum[] | EmbeddingMetadataScalarFieldEnum
    having?: EmbeddingMetadataScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EmbeddingMetadataCountAggregateInputType | true
    _min?: EmbeddingMetadataMinAggregateInputType
    _max?: EmbeddingMetadataMaxAggregateInputType
  }

  export type EmbeddingMetadataGroupByOutputType = {
    id: string
    chunk_id: string
    vector_db_id: string
    model: string
    created_at: Date
    _count: EmbeddingMetadataCountAggregateOutputType | null
    _min: EmbeddingMetadataMinAggregateOutputType | null
    _max: EmbeddingMetadataMaxAggregateOutputType | null
  }

  type GetEmbeddingMetadataGroupByPayload<T extends EmbeddingMetadataGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EmbeddingMetadataGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EmbeddingMetadataGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EmbeddingMetadataGroupByOutputType[P]>
            : GetScalarType<T[P], EmbeddingMetadataGroupByOutputType[P]>
        }
      >
    >


  export type EmbeddingMetadataSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    chunk_id?: boolean
    vector_db_id?: boolean
    model?: boolean
    created_at?: boolean
    chunk?: boolean | DocumentChunkDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["embeddingMetadata"]>

  export type EmbeddingMetadataSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    chunk_id?: boolean
    vector_db_id?: boolean
    model?: boolean
    created_at?: boolean
    chunk?: boolean | DocumentChunkDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["embeddingMetadata"]>

  export type EmbeddingMetadataSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    chunk_id?: boolean
    vector_db_id?: boolean
    model?: boolean
    created_at?: boolean
    chunk?: boolean | DocumentChunkDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["embeddingMetadata"]>

  export type EmbeddingMetadataSelectScalar = {
    id?: boolean
    chunk_id?: boolean
    vector_db_id?: boolean
    model?: boolean
    created_at?: boolean
  }

  export type EmbeddingMetadataOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "chunk_id" | "vector_db_id" | "model" | "created_at", ExtArgs["result"]["embeddingMetadata"]>
  export type EmbeddingMetadataInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    chunk?: boolean | DocumentChunkDefaultArgs<ExtArgs>
  }
  export type EmbeddingMetadataIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    chunk?: boolean | DocumentChunkDefaultArgs<ExtArgs>
  }
  export type EmbeddingMetadataIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    chunk?: boolean | DocumentChunkDefaultArgs<ExtArgs>
  }

  export type $EmbeddingMetadataPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "EmbeddingMetadata"
    objects: {
      chunk: Prisma.$DocumentChunkPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      chunk_id: string
      vector_db_id: string
      model: string
      created_at: Date
    }, ExtArgs["result"]["embeddingMetadata"]>
    composites: {}
  }

  type EmbeddingMetadataGetPayload<S extends boolean | null | undefined | EmbeddingMetadataDefaultArgs> = $Result.GetResult<Prisma.$EmbeddingMetadataPayload, S>

  type EmbeddingMetadataCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<EmbeddingMetadataFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EmbeddingMetadataCountAggregateInputType | true
    }

  export interface EmbeddingMetadataDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['EmbeddingMetadata'], meta: { name: 'EmbeddingMetadata' } }
    /**
     * Find zero or one EmbeddingMetadata that matches the filter.
     * @param {EmbeddingMetadataFindUniqueArgs} args - Arguments to find a EmbeddingMetadata
     * @example
     * // Get one EmbeddingMetadata
     * const embeddingMetadata = await prisma.embeddingMetadata.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EmbeddingMetadataFindUniqueArgs>(args: SelectSubset<T, EmbeddingMetadataFindUniqueArgs<ExtArgs>>): Prisma__EmbeddingMetadataClient<$Result.GetResult<Prisma.$EmbeddingMetadataPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one EmbeddingMetadata that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {EmbeddingMetadataFindUniqueOrThrowArgs} args - Arguments to find a EmbeddingMetadata
     * @example
     * // Get one EmbeddingMetadata
     * const embeddingMetadata = await prisma.embeddingMetadata.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EmbeddingMetadataFindUniqueOrThrowArgs>(args: SelectSubset<T, EmbeddingMetadataFindUniqueOrThrowArgs<ExtArgs>>): Prisma__EmbeddingMetadataClient<$Result.GetResult<Prisma.$EmbeddingMetadataPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first EmbeddingMetadata that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmbeddingMetadataFindFirstArgs} args - Arguments to find a EmbeddingMetadata
     * @example
     * // Get one EmbeddingMetadata
     * const embeddingMetadata = await prisma.embeddingMetadata.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EmbeddingMetadataFindFirstArgs>(args?: SelectSubset<T, EmbeddingMetadataFindFirstArgs<ExtArgs>>): Prisma__EmbeddingMetadataClient<$Result.GetResult<Prisma.$EmbeddingMetadataPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first EmbeddingMetadata that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmbeddingMetadataFindFirstOrThrowArgs} args - Arguments to find a EmbeddingMetadata
     * @example
     * // Get one EmbeddingMetadata
     * const embeddingMetadata = await prisma.embeddingMetadata.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EmbeddingMetadataFindFirstOrThrowArgs>(args?: SelectSubset<T, EmbeddingMetadataFindFirstOrThrowArgs<ExtArgs>>): Prisma__EmbeddingMetadataClient<$Result.GetResult<Prisma.$EmbeddingMetadataPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more EmbeddingMetadata that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmbeddingMetadataFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all EmbeddingMetadata
     * const embeddingMetadata = await prisma.embeddingMetadata.findMany()
     * 
     * // Get first 10 EmbeddingMetadata
     * const embeddingMetadata = await prisma.embeddingMetadata.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const embeddingMetadataWithIdOnly = await prisma.embeddingMetadata.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends EmbeddingMetadataFindManyArgs>(args?: SelectSubset<T, EmbeddingMetadataFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmbeddingMetadataPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a EmbeddingMetadata.
     * @param {EmbeddingMetadataCreateArgs} args - Arguments to create a EmbeddingMetadata.
     * @example
     * // Create one EmbeddingMetadata
     * const EmbeddingMetadata = await prisma.embeddingMetadata.create({
     *   data: {
     *     // ... data to create a EmbeddingMetadata
     *   }
     * })
     * 
     */
    create<T extends EmbeddingMetadataCreateArgs>(args: SelectSubset<T, EmbeddingMetadataCreateArgs<ExtArgs>>): Prisma__EmbeddingMetadataClient<$Result.GetResult<Prisma.$EmbeddingMetadataPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many EmbeddingMetadata.
     * @param {EmbeddingMetadataCreateManyArgs} args - Arguments to create many EmbeddingMetadata.
     * @example
     * // Create many EmbeddingMetadata
     * const embeddingMetadata = await prisma.embeddingMetadata.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends EmbeddingMetadataCreateManyArgs>(args?: SelectSubset<T, EmbeddingMetadataCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many EmbeddingMetadata and returns the data saved in the database.
     * @param {EmbeddingMetadataCreateManyAndReturnArgs} args - Arguments to create many EmbeddingMetadata.
     * @example
     * // Create many EmbeddingMetadata
     * const embeddingMetadata = await prisma.embeddingMetadata.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many EmbeddingMetadata and only return the `id`
     * const embeddingMetadataWithIdOnly = await prisma.embeddingMetadata.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends EmbeddingMetadataCreateManyAndReturnArgs>(args?: SelectSubset<T, EmbeddingMetadataCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmbeddingMetadataPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a EmbeddingMetadata.
     * @param {EmbeddingMetadataDeleteArgs} args - Arguments to delete one EmbeddingMetadata.
     * @example
     * // Delete one EmbeddingMetadata
     * const EmbeddingMetadata = await prisma.embeddingMetadata.delete({
     *   where: {
     *     // ... filter to delete one EmbeddingMetadata
     *   }
     * })
     * 
     */
    delete<T extends EmbeddingMetadataDeleteArgs>(args: SelectSubset<T, EmbeddingMetadataDeleteArgs<ExtArgs>>): Prisma__EmbeddingMetadataClient<$Result.GetResult<Prisma.$EmbeddingMetadataPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one EmbeddingMetadata.
     * @param {EmbeddingMetadataUpdateArgs} args - Arguments to update one EmbeddingMetadata.
     * @example
     * // Update one EmbeddingMetadata
     * const embeddingMetadata = await prisma.embeddingMetadata.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends EmbeddingMetadataUpdateArgs>(args: SelectSubset<T, EmbeddingMetadataUpdateArgs<ExtArgs>>): Prisma__EmbeddingMetadataClient<$Result.GetResult<Prisma.$EmbeddingMetadataPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more EmbeddingMetadata.
     * @param {EmbeddingMetadataDeleteManyArgs} args - Arguments to filter EmbeddingMetadata to delete.
     * @example
     * // Delete a few EmbeddingMetadata
     * const { count } = await prisma.embeddingMetadata.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends EmbeddingMetadataDeleteManyArgs>(args?: SelectSubset<T, EmbeddingMetadataDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more EmbeddingMetadata.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmbeddingMetadataUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many EmbeddingMetadata
     * const embeddingMetadata = await prisma.embeddingMetadata.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends EmbeddingMetadataUpdateManyArgs>(args: SelectSubset<T, EmbeddingMetadataUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more EmbeddingMetadata and returns the data updated in the database.
     * @param {EmbeddingMetadataUpdateManyAndReturnArgs} args - Arguments to update many EmbeddingMetadata.
     * @example
     * // Update many EmbeddingMetadata
     * const embeddingMetadata = await prisma.embeddingMetadata.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more EmbeddingMetadata and only return the `id`
     * const embeddingMetadataWithIdOnly = await prisma.embeddingMetadata.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends EmbeddingMetadataUpdateManyAndReturnArgs>(args: SelectSubset<T, EmbeddingMetadataUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmbeddingMetadataPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one EmbeddingMetadata.
     * @param {EmbeddingMetadataUpsertArgs} args - Arguments to update or create a EmbeddingMetadata.
     * @example
     * // Update or create a EmbeddingMetadata
     * const embeddingMetadata = await prisma.embeddingMetadata.upsert({
     *   create: {
     *     // ... data to create a EmbeddingMetadata
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the EmbeddingMetadata we want to update
     *   }
     * })
     */
    upsert<T extends EmbeddingMetadataUpsertArgs>(args: SelectSubset<T, EmbeddingMetadataUpsertArgs<ExtArgs>>): Prisma__EmbeddingMetadataClient<$Result.GetResult<Prisma.$EmbeddingMetadataPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of EmbeddingMetadata.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmbeddingMetadataCountArgs} args - Arguments to filter EmbeddingMetadata to count.
     * @example
     * // Count the number of EmbeddingMetadata
     * const count = await prisma.embeddingMetadata.count({
     *   where: {
     *     // ... the filter for the EmbeddingMetadata we want to count
     *   }
     * })
    **/
    count<T extends EmbeddingMetadataCountArgs>(
      args?: Subset<T, EmbeddingMetadataCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EmbeddingMetadataCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a EmbeddingMetadata.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmbeddingMetadataAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EmbeddingMetadataAggregateArgs>(args: Subset<T, EmbeddingMetadataAggregateArgs>): Prisma.PrismaPromise<GetEmbeddingMetadataAggregateType<T>>

    /**
     * Group by EmbeddingMetadata.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmbeddingMetadataGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends EmbeddingMetadataGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: EmbeddingMetadataGroupByArgs['orderBy'] }
        : { orderBy?: EmbeddingMetadataGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, EmbeddingMetadataGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEmbeddingMetadataGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the EmbeddingMetadata model
   */
  readonly fields: EmbeddingMetadataFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for EmbeddingMetadata.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__EmbeddingMetadataClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    chunk<T extends DocumentChunkDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DocumentChunkDefaultArgs<ExtArgs>>): Prisma__DocumentChunkClient<$Result.GetResult<Prisma.$DocumentChunkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the EmbeddingMetadata model
   */
  interface EmbeddingMetadataFieldRefs {
    readonly id: FieldRef<"EmbeddingMetadata", 'String'>
    readonly chunk_id: FieldRef<"EmbeddingMetadata", 'String'>
    readonly vector_db_id: FieldRef<"EmbeddingMetadata", 'String'>
    readonly model: FieldRef<"EmbeddingMetadata", 'String'>
    readonly created_at: FieldRef<"EmbeddingMetadata", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * EmbeddingMetadata findUnique
   */
  export type EmbeddingMetadataFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmbeddingMetadata
     */
    select?: EmbeddingMetadataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmbeddingMetadata
     */
    omit?: EmbeddingMetadataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmbeddingMetadataInclude<ExtArgs> | null
    /**
     * Filter, which EmbeddingMetadata to fetch.
     */
    where: EmbeddingMetadataWhereUniqueInput
  }

  /**
   * EmbeddingMetadata findUniqueOrThrow
   */
  export type EmbeddingMetadataFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmbeddingMetadata
     */
    select?: EmbeddingMetadataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmbeddingMetadata
     */
    omit?: EmbeddingMetadataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmbeddingMetadataInclude<ExtArgs> | null
    /**
     * Filter, which EmbeddingMetadata to fetch.
     */
    where: EmbeddingMetadataWhereUniqueInput
  }

  /**
   * EmbeddingMetadata findFirst
   */
  export type EmbeddingMetadataFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmbeddingMetadata
     */
    select?: EmbeddingMetadataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmbeddingMetadata
     */
    omit?: EmbeddingMetadataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmbeddingMetadataInclude<ExtArgs> | null
    /**
     * Filter, which EmbeddingMetadata to fetch.
     */
    where?: EmbeddingMetadataWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EmbeddingMetadata to fetch.
     */
    orderBy?: EmbeddingMetadataOrderByWithRelationInput | EmbeddingMetadataOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for EmbeddingMetadata.
     */
    cursor?: EmbeddingMetadataWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EmbeddingMetadata from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EmbeddingMetadata.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EmbeddingMetadata.
     */
    distinct?: EmbeddingMetadataScalarFieldEnum | EmbeddingMetadataScalarFieldEnum[]
  }

  /**
   * EmbeddingMetadata findFirstOrThrow
   */
  export type EmbeddingMetadataFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmbeddingMetadata
     */
    select?: EmbeddingMetadataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmbeddingMetadata
     */
    omit?: EmbeddingMetadataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmbeddingMetadataInclude<ExtArgs> | null
    /**
     * Filter, which EmbeddingMetadata to fetch.
     */
    where?: EmbeddingMetadataWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EmbeddingMetadata to fetch.
     */
    orderBy?: EmbeddingMetadataOrderByWithRelationInput | EmbeddingMetadataOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for EmbeddingMetadata.
     */
    cursor?: EmbeddingMetadataWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EmbeddingMetadata from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EmbeddingMetadata.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EmbeddingMetadata.
     */
    distinct?: EmbeddingMetadataScalarFieldEnum | EmbeddingMetadataScalarFieldEnum[]
  }

  /**
   * EmbeddingMetadata findMany
   */
  export type EmbeddingMetadataFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmbeddingMetadata
     */
    select?: EmbeddingMetadataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmbeddingMetadata
     */
    omit?: EmbeddingMetadataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmbeddingMetadataInclude<ExtArgs> | null
    /**
     * Filter, which EmbeddingMetadata to fetch.
     */
    where?: EmbeddingMetadataWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EmbeddingMetadata to fetch.
     */
    orderBy?: EmbeddingMetadataOrderByWithRelationInput | EmbeddingMetadataOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing EmbeddingMetadata.
     */
    cursor?: EmbeddingMetadataWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EmbeddingMetadata from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EmbeddingMetadata.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EmbeddingMetadata.
     */
    distinct?: EmbeddingMetadataScalarFieldEnum | EmbeddingMetadataScalarFieldEnum[]
  }

  /**
   * EmbeddingMetadata create
   */
  export type EmbeddingMetadataCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmbeddingMetadata
     */
    select?: EmbeddingMetadataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmbeddingMetadata
     */
    omit?: EmbeddingMetadataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmbeddingMetadataInclude<ExtArgs> | null
    /**
     * The data needed to create a EmbeddingMetadata.
     */
    data: XOR<EmbeddingMetadataCreateInput, EmbeddingMetadataUncheckedCreateInput>
  }

  /**
   * EmbeddingMetadata createMany
   */
  export type EmbeddingMetadataCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many EmbeddingMetadata.
     */
    data: EmbeddingMetadataCreateManyInput | EmbeddingMetadataCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * EmbeddingMetadata createManyAndReturn
   */
  export type EmbeddingMetadataCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmbeddingMetadata
     */
    select?: EmbeddingMetadataSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the EmbeddingMetadata
     */
    omit?: EmbeddingMetadataOmit<ExtArgs> | null
    /**
     * The data used to create many EmbeddingMetadata.
     */
    data: EmbeddingMetadataCreateManyInput | EmbeddingMetadataCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmbeddingMetadataIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * EmbeddingMetadata update
   */
  export type EmbeddingMetadataUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmbeddingMetadata
     */
    select?: EmbeddingMetadataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmbeddingMetadata
     */
    omit?: EmbeddingMetadataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmbeddingMetadataInclude<ExtArgs> | null
    /**
     * The data needed to update a EmbeddingMetadata.
     */
    data: XOR<EmbeddingMetadataUpdateInput, EmbeddingMetadataUncheckedUpdateInput>
    /**
     * Choose, which EmbeddingMetadata to update.
     */
    where: EmbeddingMetadataWhereUniqueInput
  }

  /**
   * EmbeddingMetadata updateMany
   */
  export type EmbeddingMetadataUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update EmbeddingMetadata.
     */
    data: XOR<EmbeddingMetadataUpdateManyMutationInput, EmbeddingMetadataUncheckedUpdateManyInput>
    /**
     * Filter which EmbeddingMetadata to update
     */
    where?: EmbeddingMetadataWhereInput
    /**
     * Limit how many EmbeddingMetadata to update.
     */
    limit?: number
  }

  /**
   * EmbeddingMetadata updateManyAndReturn
   */
  export type EmbeddingMetadataUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmbeddingMetadata
     */
    select?: EmbeddingMetadataSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the EmbeddingMetadata
     */
    omit?: EmbeddingMetadataOmit<ExtArgs> | null
    /**
     * The data used to update EmbeddingMetadata.
     */
    data: XOR<EmbeddingMetadataUpdateManyMutationInput, EmbeddingMetadataUncheckedUpdateManyInput>
    /**
     * Filter which EmbeddingMetadata to update
     */
    where?: EmbeddingMetadataWhereInput
    /**
     * Limit how many EmbeddingMetadata to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmbeddingMetadataIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * EmbeddingMetadata upsert
   */
  export type EmbeddingMetadataUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmbeddingMetadata
     */
    select?: EmbeddingMetadataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmbeddingMetadata
     */
    omit?: EmbeddingMetadataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmbeddingMetadataInclude<ExtArgs> | null
    /**
     * The filter to search for the EmbeddingMetadata to update in case it exists.
     */
    where: EmbeddingMetadataWhereUniqueInput
    /**
     * In case the EmbeddingMetadata found by the `where` argument doesn't exist, create a new EmbeddingMetadata with this data.
     */
    create: XOR<EmbeddingMetadataCreateInput, EmbeddingMetadataUncheckedCreateInput>
    /**
     * In case the EmbeddingMetadata was found with the provided `where` argument, update it with this data.
     */
    update: XOR<EmbeddingMetadataUpdateInput, EmbeddingMetadataUncheckedUpdateInput>
  }

  /**
   * EmbeddingMetadata delete
   */
  export type EmbeddingMetadataDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmbeddingMetadata
     */
    select?: EmbeddingMetadataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmbeddingMetadata
     */
    omit?: EmbeddingMetadataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmbeddingMetadataInclude<ExtArgs> | null
    /**
     * Filter which EmbeddingMetadata to delete.
     */
    where: EmbeddingMetadataWhereUniqueInput
  }

  /**
   * EmbeddingMetadata deleteMany
   */
  export type EmbeddingMetadataDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EmbeddingMetadata to delete
     */
    where?: EmbeddingMetadataWhereInput
    /**
     * Limit how many EmbeddingMetadata to delete.
     */
    limit?: number
  }

  /**
   * EmbeddingMetadata without action
   */
  export type EmbeddingMetadataDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmbeddingMetadata
     */
    select?: EmbeddingMetadataSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EmbeddingMetadata
     */
    omit?: EmbeddingMetadataOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmbeddingMetadataInclude<ExtArgs> | null
  }


  /**
   * Model RagQuery
   */

  export type AggregateRagQuery = {
    _count: RagQueryCountAggregateOutputType | null
    _min: RagQueryMinAggregateOutputType | null
    _max: RagQueryMaxAggregateOutputType | null
  }

  export type RagQueryMinAggregateOutputType = {
    id: string | null
    user_id: string | null
    query: string | null
    query_hash: string | null
    embedding_cached: boolean | null
    created_at: Date | null
  }

  export type RagQueryMaxAggregateOutputType = {
    id: string | null
    user_id: string | null
    query: string | null
    query_hash: string | null
    embedding_cached: boolean | null
    created_at: Date | null
  }

  export type RagQueryCountAggregateOutputType = {
    id: number
    user_id: number
    query: number
    query_hash: number
    embedding_cached: number
    created_at: number
    _all: number
  }


  export type RagQueryMinAggregateInputType = {
    id?: true
    user_id?: true
    query?: true
    query_hash?: true
    embedding_cached?: true
    created_at?: true
  }

  export type RagQueryMaxAggregateInputType = {
    id?: true
    user_id?: true
    query?: true
    query_hash?: true
    embedding_cached?: true
    created_at?: true
  }

  export type RagQueryCountAggregateInputType = {
    id?: true
    user_id?: true
    query?: true
    query_hash?: true
    embedding_cached?: true
    created_at?: true
    _all?: true
  }

  export type RagQueryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RagQuery to aggregate.
     */
    where?: RagQueryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RagQueries to fetch.
     */
    orderBy?: RagQueryOrderByWithRelationInput | RagQueryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RagQueryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RagQueries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RagQueries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RagQueries
    **/
    _count?: true | RagQueryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RagQueryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RagQueryMaxAggregateInputType
  }

  export type GetRagQueryAggregateType<T extends RagQueryAggregateArgs> = {
        [P in keyof T & keyof AggregateRagQuery]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRagQuery[P]>
      : GetScalarType<T[P], AggregateRagQuery[P]>
  }




  export type RagQueryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RagQueryWhereInput
    orderBy?: RagQueryOrderByWithAggregationInput | RagQueryOrderByWithAggregationInput[]
    by: RagQueryScalarFieldEnum[] | RagQueryScalarFieldEnum
    having?: RagQueryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RagQueryCountAggregateInputType | true
    _min?: RagQueryMinAggregateInputType
    _max?: RagQueryMaxAggregateInputType
  }

  export type RagQueryGroupByOutputType = {
    id: string
    user_id: string
    query: string
    query_hash: string
    embedding_cached: boolean
    created_at: Date
    _count: RagQueryCountAggregateOutputType | null
    _min: RagQueryMinAggregateOutputType | null
    _max: RagQueryMaxAggregateOutputType | null
  }

  type GetRagQueryGroupByPayload<T extends RagQueryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RagQueryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RagQueryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RagQueryGroupByOutputType[P]>
            : GetScalarType<T[P], RagQueryGroupByOutputType[P]>
        }
      >
    >


  export type RagQuerySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    query?: boolean
    query_hash?: boolean
    embedding_cached?: boolean
    created_at?: boolean
    results?: boolean | RagQuery$resultsArgs<ExtArgs>
    _count?: boolean | RagQueryCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["ragQuery"]>

  export type RagQuerySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    query?: boolean
    query_hash?: boolean
    embedding_cached?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["ragQuery"]>

  export type RagQuerySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    query?: boolean
    query_hash?: boolean
    embedding_cached?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["ragQuery"]>

  export type RagQuerySelectScalar = {
    id?: boolean
    user_id?: boolean
    query?: boolean
    query_hash?: boolean
    embedding_cached?: boolean
    created_at?: boolean
  }

  export type RagQueryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "user_id" | "query" | "query_hash" | "embedding_cached" | "created_at", ExtArgs["result"]["ragQuery"]>
  export type RagQueryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    results?: boolean | RagQuery$resultsArgs<ExtArgs>
    _count?: boolean | RagQueryCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type RagQueryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type RagQueryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $RagQueryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RagQuery"
    objects: {
      results: Prisma.$RagResultPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      user_id: string
      query: string
      query_hash: string
      embedding_cached: boolean
      created_at: Date
    }, ExtArgs["result"]["ragQuery"]>
    composites: {}
  }

  type RagQueryGetPayload<S extends boolean | null | undefined | RagQueryDefaultArgs> = $Result.GetResult<Prisma.$RagQueryPayload, S>

  type RagQueryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RagQueryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RagQueryCountAggregateInputType | true
    }

  export interface RagQueryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RagQuery'], meta: { name: 'RagQuery' } }
    /**
     * Find zero or one RagQuery that matches the filter.
     * @param {RagQueryFindUniqueArgs} args - Arguments to find a RagQuery
     * @example
     * // Get one RagQuery
     * const ragQuery = await prisma.ragQuery.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RagQueryFindUniqueArgs>(args: SelectSubset<T, RagQueryFindUniqueArgs<ExtArgs>>): Prisma__RagQueryClient<$Result.GetResult<Prisma.$RagQueryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RagQuery that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RagQueryFindUniqueOrThrowArgs} args - Arguments to find a RagQuery
     * @example
     * // Get one RagQuery
     * const ragQuery = await prisma.ragQuery.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RagQueryFindUniqueOrThrowArgs>(args: SelectSubset<T, RagQueryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RagQueryClient<$Result.GetResult<Prisma.$RagQueryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RagQuery that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RagQueryFindFirstArgs} args - Arguments to find a RagQuery
     * @example
     * // Get one RagQuery
     * const ragQuery = await prisma.ragQuery.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RagQueryFindFirstArgs>(args?: SelectSubset<T, RagQueryFindFirstArgs<ExtArgs>>): Prisma__RagQueryClient<$Result.GetResult<Prisma.$RagQueryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RagQuery that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RagQueryFindFirstOrThrowArgs} args - Arguments to find a RagQuery
     * @example
     * // Get one RagQuery
     * const ragQuery = await prisma.ragQuery.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RagQueryFindFirstOrThrowArgs>(args?: SelectSubset<T, RagQueryFindFirstOrThrowArgs<ExtArgs>>): Prisma__RagQueryClient<$Result.GetResult<Prisma.$RagQueryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RagQueries that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RagQueryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RagQueries
     * const ragQueries = await prisma.ragQuery.findMany()
     * 
     * // Get first 10 RagQueries
     * const ragQueries = await prisma.ragQuery.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const ragQueryWithIdOnly = await prisma.ragQuery.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RagQueryFindManyArgs>(args?: SelectSubset<T, RagQueryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RagQueryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RagQuery.
     * @param {RagQueryCreateArgs} args - Arguments to create a RagQuery.
     * @example
     * // Create one RagQuery
     * const RagQuery = await prisma.ragQuery.create({
     *   data: {
     *     // ... data to create a RagQuery
     *   }
     * })
     * 
     */
    create<T extends RagQueryCreateArgs>(args: SelectSubset<T, RagQueryCreateArgs<ExtArgs>>): Prisma__RagQueryClient<$Result.GetResult<Prisma.$RagQueryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RagQueries.
     * @param {RagQueryCreateManyArgs} args - Arguments to create many RagQueries.
     * @example
     * // Create many RagQueries
     * const ragQuery = await prisma.ragQuery.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RagQueryCreateManyArgs>(args?: SelectSubset<T, RagQueryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RagQueries and returns the data saved in the database.
     * @param {RagQueryCreateManyAndReturnArgs} args - Arguments to create many RagQueries.
     * @example
     * // Create many RagQueries
     * const ragQuery = await prisma.ragQuery.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RagQueries and only return the `id`
     * const ragQueryWithIdOnly = await prisma.ragQuery.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RagQueryCreateManyAndReturnArgs>(args?: SelectSubset<T, RagQueryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RagQueryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a RagQuery.
     * @param {RagQueryDeleteArgs} args - Arguments to delete one RagQuery.
     * @example
     * // Delete one RagQuery
     * const RagQuery = await prisma.ragQuery.delete({
     *   where: {
     *     // ... filter to delete one RagQuery
     *   }
     * })
     * 
     */
    delete<T extends RagQueryDeleteArgs>(args: SelectSubset<T, RagQueryDeleteArgs<ExtArgs>>): Prisma__RagQueryClient<$Result.GetResult<Prisma.$RagQueryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RagQuery.
     * @param {RagQueryUpdateArgs} args - Arguments to update one RagQuery.
     * @example
     * // Update one RagQuery
     * const ragQuery = await prisma.ragQuery.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RagQueryUpdateArgs>(args: SelectSubset<T, RagQueryUpdateArgs<ExtArgs>>): Prisma__RagQueryClient<$Result.GetResult<Prisma.$RagQueryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RagQueries.
     * @param {RagQueryDeleteManyArgs} args - Arguments to filter RagQueries to delete.
     * @example
     * // Delete a few RagQueries
     * const { count } = await prisma.ragQuery.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RagQueryDeleteManyArgs>(args?: SelectSubset<T, RagQueryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RagQueries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RagQueryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RagQueries
     * const ragQuery = await prisma.ragQuery.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RagQueryUpdateManyArgs>(args: SelectSubset<T, RagQueryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RagQueries and returns the data updated in the database.
     * @param {RagQueryUpdateManyAndReturnArgs} args - Arguments to update many RagQueries.
     * @example
     * // Update many RagQueries
     * const ragQuery = await prisma.ragQuery.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more RagQueries and only return the `id`
     * const ragQueryWithIdOnly = await prisma.ragQuery.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RagQueryUpdateManyAndReturnArgs>(args: SelectSubset<T, RagQueryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RagQueryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one RagQuery.
     * @param {RagQueryUpsertArgs} args - Arguments to update or create a RagQuery.
     * @example
     * // Update or create a RagQuery
     * const ragQuery = await prisma.ragQuery.upsert({
     *   create: {
     *     // ... data to create a RagQuery
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RagQuery we want to update
     *   }
     * })
     */
    upsert<T extends RagQueryUpsertArgs>(args: SelectSubset<T, RagQueryUpsertArgs<ExtArgs>>): Prisma__RagQueryClient<$Result.GetResult<Prisma.$RagQueryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RagQueries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RagQueryCountArgs} args - Arguments to filter RagQueries to count.
     * @example
     * // Count the number of RagQueries
     * const count = await prisma.ragQuery.count({
     *   where: {
     *     // ... the filter for the RagQueries we want to count
     *   }
     * })
    **/
    count<T extends RagQueryCountArgs>(
      args?: Subset<T, RagQueryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RagQueryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RagQuery.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RagQueryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RagQueryAggregateArgs>(args: Subset<T, RagQueryAggregateArgs>): Prisma.PrismaPromise<GetRagQueryAggregateType<T>>

    /**
     * Group by RagQuery.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RagQueryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RagQueryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RagQueryGroupByArgs['orderBy'] }
        : { orderBy?: RagQueryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RagQueryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRagQueryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RagQuery model
   */
  readonly fields: RagQueryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RagQuery.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RagQueryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    results<T extends RagQuery$resultsArgs<ExtArgs> = {}>(args?: Subset<T, RagQuery$resultsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RagResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RagQuery model
   */
  interface RagQueryFieldRefs {
    readonly id: FieldRef<"RagQuery", 'String'>
    readonly user_id: FieldRef<"RagQuery", 'String'>
    readonly query: FieldRef<"RagQuery", 'String'>
    readonly query_hash: FieldRef<"RagQuery", 'String'>
    readonly embedding_cached: FieldRef<"RagQuery", 'Boolean'>
    readonly created_at: FieldRef<"RagQuery", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RagQuery findUnique
   */
  export type RagQueryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagQuery
     */
    select?: RagQuerySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RagQuery
     */
    omit?: RagQueryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RagQueryInclude<ExtArgs> | null
    /**
     * Filter, which RagQuery to fetch.
     */
    where: RagQueryWhereUniqueInput
  }

  /**
   * RagQuery findUniqueOrThrow
   */
  export type RagQueryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagQuery
     */
    select?: RagQuerySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RagQuery
     */
    omit?: RagQueryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RagQueryInclude<ExtArgs> | null
    /**
     * Filter, which RagQuery to fetch.
     */
    where: RagQueryWhereUniqueInput
  }

  /**
   * RagQuery findFirst
   */
  export type RagQueryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagQuery
     */
    select?: RagQuerySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RagQuery
     */
    omit?: RagQueryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RagQueryInclude<ExtArgs> | null
    /**
     * Filter, which RagQuery to fetch.
     */
    where?: RagQueryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RagQueries to fetch.
     */
    orderBy?: RagQueryOrderByWithRelationInput | RagQueryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RagQueries.
     */
    cursor?: RagQueryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RagQueries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RagQueries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RagQueries.
     */
    distinct?: RagQueryScalarFieldEnum | RagQueryScalarFieldEnum[]
  }

  /**
   * RagQuery findFirstOrThrow
   */
  export type RagQueryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagQuery
     */
    select?: RagQuerySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RagQuery
     */
    omit?: RagQueryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RagQueryInclude<ExtArgs> | null
    /**
     * Filter, which RagQuery to fetch.
     */
    where?: RagQueryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RagQueries to fetch.
     */
    orderBy?: RagQueryOrderByWithRelationInput | RagQueryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RagQueries.
     */
    cursor?: RagQueryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RagQueries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RagQueries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RagQueries.
     */
    distinct?: RagQueryScalarFieldEnum | RagQueryScalarFieldEnum[]
  }

  /**
   * RagQuery findMany
   */
  export type RagQueryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagQuery
     */
    select?: RagQuerySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RagQuery
     */
    omit?: RagQueryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RagQueryInclude<ExtArgs> | null
    /**
     * Filter, which RagQueries to fetch.
     */
    where?: RagQueryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RagQueries to fetch.
     */
    orderBy?: RagQueryOrderByWithRelationInput | RagQueryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RagQueries.
     */
    cursor?: RagQueryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RagQueries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RagQueries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RagQueries.
     */
    distinct?: RagQueryScalarFieldEnum | RagQueryScalarFieldEnum[]
  }

  /**
   * RagQuery create
   */
  export type RagQueryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagQuery
     */
    select?: RagQuerySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RagQuery
     */
    omit?: RagQueryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RagQueryInclude<ExtArgs> | null
    /**
     * The data needed to create a RagQuery.
     */
    data: XOR<RagQueryCreateInput, RagQueryUncheckedCreateInput>
  }

  /**
   * RagQuery createMany
   */
  export type RagQueryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RagQueries.
     */
    data: RagQueryCreateManyInput | RagQueryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RagQuery createManyAndReturn
   */
  export type RagQueryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagQuery
     */
    select?: RagQuerySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RagQuery
     */
    omit?: RagQueryOmit<ExtArgs> | null
    /**
     * The data used to create many RagQueries.
     */
    data: RagQueryCreateManyInput | RagQueryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RagQuery update
   */
  export type RagQueryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagQuery
     */
    select?: RagQuerySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RagQuery
     */
    omit?: RagQueryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RagQueryInclude<ExtArgs> | null
    /**
     * The data needed to update a RagQuery.
     */
    data: XOR<RagQueryUpdateInput, RagQueryUncheckedUpdateInput>
    /**
     * Choose, which RagQuery to update.
     */
    where: RagQueryWhereUniqueInput
  }

  /**
   * RagQuery updateMany
   */
  export type RagQueryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RagQueries.
     */
    data: XOR<RagQueryUpdateManyMutationInput, RagQueryUncheckedUpdateManyInput>
    /**
     * Filter which RagQueries to update
     */
    where?: RagQueryWhereInput
    /**
     * Limit how many RagQueries to update.
     */
    limit?: number
  }

  /**
   * RagQuery updateManyAndReturn
   */
  export type RagQueryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagQuery
     */
    select?: RagQuerySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RagQuery
     */
    omit?: RagQueryOmit<ExtArgs> | null
    /**
     * The data used to update RagQueries.
     */
    data: XOR<RagQueryUpdateManyMutationInput, RagQueryUncheckedUpdateManyInput>
    /**
     * Filter which RagQueries to update
     */
    where?: RagQueryWhereInput
    /**
     * Limit how many RagQueries to update.
     */
    limit?: number
  }

  /**
   * RagQuery upsert
   */
  export type RagQueryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagQuery
     */
    select?: RagQuerySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RagQuery
     */
    omit?: RagQueryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RagQueryInclude<ExtArgs> | null
    /**
     * The filter to search for the RagQuery to update in case it exists.
     */
    where: RagQueryWhereUniqueInput
    /**
     * In case the RagQuery found by the `where` argument doesn't exist, create a new RagQuery with this data.
     */
    create: XOR<RagQueryCreateInput, RagQueryUncheckedCreateInput>
    /**
     * In case the RagQuery was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RagQueryUpdateInput, RagQueryUncheckedUpdateInput>
  }

  /**
   * RagQuery delete
   */
  export type RagQueryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagQuery
     */
    select?: RagQuerySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RagQuery
     */
    omit?: RagQueryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RagQueryInclude<ExtArgs> | null
    /**
     * Filter which RagQuery to delete.
     */
    where: RagQueryWhereUniqueInput
  }

  /**
   * RagQuery deleteMany
   */
  export type RagQueryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RagQueries to delete
     */
    where?: RagQueryWhereInput
    /**
     * Limit how many RagQueries to delete.
     */
    limit?: number
  }

  /**
   * RagQuery.results
   */
  export type RagQuery$resultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagResult
     */
    select?: RagResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RagResult
     */
    omit?: RagResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RagResultInclude<ExtArgs> | null
    where?: RagResultWhereInput
    orderBy?: RagResultOrderByWithRelationInput | RagResultOrderByWithRelationInput[]
    cursor?: RagResultWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RagResultScalarFieldEnum | RagResultScalarFieldEnum[]
  }

  /**
   * RagQuery without action
   */
  export type RagQueryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagQuery
     */
    select?: RagQuerySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RagQuery
     */
    omit?: RagQueryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RagQueryInclude<ExtArgs> | null
  }


  /**
   * Model RagResult
   */

  export type AggregateRagResult = {
    _count: RagResultCountAggregateOutputType | null
    _avg: RagResultAvgAggregateOutputType | null
    _sum: RagResultSumAggregateOutputType | null
    _min: RagResultMinAggregateOutputType | null
    _max: RagResultMaxAggregateOutputType | null
  }

  export type RagResultAvgAggregateOutputType = {
    score: number | null
    rerank_score: number | null
  }

  export type RagResultSumAggregateOutputType = {
    score: number | null
    rerank_score: number | null
  }

  export type RagResultMinAggregateOutputType = {
    id: string | null
    query_id: string | null
    chunk_id: string | null
    score: number | null
    rerank_score: number | null
  }

  export type RagResultMaxAggregateOutputType = {
    id: string | null
    query_id: string | null
    chunk_id: string | null
    score: number | null
    rerank_score: number | null
  }

  export type RagResultCountAggregateOutputType = {
    id: number
    query_id: number
    chunk_id: number
    score: number
    rerank_score: number
    _all: number
  }


  export type RagResultAvgAggregateInputType = {
    score?: true
    rerank_score?: true
  }

  export type RagResultSumAggregateInputType = {
    score?: true
    rerank_score?: true
  }

  export type RagResultMinAggregateInputType = {
    id?: true
    query_id?: true
    chunk_id?: true
    score?: true
    rerank_score?: true
  }

  export type RagResultMaxAggregateInputType = {
    id?: true
    query_id?: true
    chunk_id?: true
    score?: true
    rerank_score?: true
  }

  export type RagResultCountAggregateInputType = {
    id?: true
    query_id?: true
    chunk_id?: true
    score?: true
    rerank_score?: true
    _all?: true
  }

  export type RagResultAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RagResult to aggregate.
     */
    where?: RagResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RagResults to fetch.
     */
    orderBy?: RagResultOrderByWithRelationInput | RagResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RagResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RagResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RagResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RagResults
    **/
    _count?: true | RagResultCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RagResultAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RagResultSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RagResultMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RagResultMaxAggregateInputType
  }

  export type GetRagResultAggregateType<T extends RagResultAggregateArgs> = {
        [P in keyof T & keyof AggregateRagResult]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRagResult[P]>
      : GetScalarType<T[P], AggregateRagResult[P]>
  }




  export type RagResultGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RagResultWhereInput
    orderBy?: RagResultOrderByWithAggregationInput | RagResultOrderByWithAggregationInput[]
    by: RagResultScalarFieldEnum[] | RagResultScalarFieldEnum
    having?: RagResultScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RagResultCountAggregateInputType | true
    _avg?: RagResultAvgAggregateInputType
    _sum?: RagResultSumAggregateInputType
    _min?: RagResultMinAggregateInputType
    _max?: RagResultMaxAggregateInputType
  }

  export type RagResultGroupByOutputType = {
    id: string
    query_id: string
    chunk_id: string
    score: number
    rerank_score: number | null
    _count: RagResultCountAggregateOutputType | null
    _avg: RagResultAvgAggregateOutputType | null
    _sum: RagResultSumAggregateOutputType | null
    _min: RagResultMinAggregateOutputType | null
    _max: RagResultMaxAggregateOutputType | null
  }

  type GetRagResultGroupByPayload<T extends RagResultGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RagResultGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RagResultGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RagResultGroupByOutputType[P]>
            : GetScalarType<T[P], RagResultGroupByOutputType[P]>
        }
      >
    >


  export type RagResultSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    query_id?: boolean
    chunk_id?: boolean
    score?: boolean
    rerank_score?: boolean
    query?: boolean | RagQueryDefaultArgs<ExtArgs>
    chunk?: boolean | DocumentChunkDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["ragResult"]>

  export type RagResultSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    query_id?: boolean
    chunk_id?: boolean
    score?: boolean
    rerank_score?: boolean
    query?: boolean | RagQueryDefaultArgs<ExtArgs>
    chunk?: boolean | DocumentChunkDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["ragResult"]>

  export type RagResultSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    query_id?: boolean
    chunk_id?: boolean
    score?: boolean
    rerank_score?: boolean
    query?: boolean | RagQueryDefaultArgs<ExtArgs>
    chunk?: boolean | DocumentChunkDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["ragResult"]>

  export type RagResultSelectScalar = {
    id?: boolean
    query_id?: boolean
    chunk_id?: boolean
    score?: boolean
    rerank_score?: boolean
  }

  export type RagResultOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "query_id" | "chunk_id" | "score" | "rerank_score", ExtArgs["result"]["ragResult"]>
  export type RagResultInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    query?: boolean | RagQueryDefaultArgs<ExtArgs>
    chunk?: boolean | DocumentChunkDefaultArgs<ExtArgs>
  }
  export type RagResultIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    query?: boolean | RagQueryDefaultArgs<ExtArgs>
    chunk?: boolean | DocumentChunkDefaultArgs<ExtArgs>
  }
  export type RagResultIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    query?: boolean | RagQueryDefaultArgs<ExtArgs>
    chunk?: boolean | DocumentChunkDefaultArgs<ExtArgs>
  }

  export type $RagResultPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RagResult"
    objects: {
      query: Prisma.$RagQueryPayload<ExtArgs>
      chunk: Prisma.$DocumentChunkPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      query_id: string
      chunk_id: string
      score: number
      rerank_score: number | null
    }, ExtArgs["result"]["ragResult"]>
    composites: {}
  }

  type RagResultGetPayload<S extends boolean | null | undefined | RagResultDefaultArgs> = $Result.GetResult<Prisma.$RagResultPayload, S>

  type RagResultCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RagResultFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RagResultCountAggregateInputType | true
    }

  export interface RagResultDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RagResult'], meta: { name: 'RagResult' } }
    /**
     * Find zero or one RagResult that matches the filter.
     * @param {RagResultFindUniqueArgs} args - Arguments to find a RagResult
     * @example
     * // Get one RagResult
     * const ragResult = await prisma.ragResult.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RagResultFindUniqueArgs>(args: SelectSubset<T, RagResultFindUniqueArgs<ExtArgs>>): Prisma__RagResultClient<$Result.GetResult<Prisma.$RagResultPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RagResult that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RagResultFindUniqueOrThrowArgs} args - Arguments to find a RagResult
     * @example
     * // Get one RagResult
     * const ragResult = await prisma.ragResult.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RagResultFindUniqueOrThrowArgs>(args: SelectSubset<T, RagResultFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RagResultClient<$Result.GetResult<Prisma.$RagResultPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RagResult that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RagResultFindFirstArgs} args - Arguments to find a RagResult
     * @example
     * // Get one RagResult
     * const ragResult = await prisma.ragResult.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RagResultFindFirstArgs>(args?: SelectSubset<T, RagResultFindFirstArgs<ExtArgs>>): Prisma__RagResultClient<$Result.GetResult<Prisma.$RagResultPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RagResult that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RagResultFindFirstOrThrowArgs} args - Arguments to find a RagResult
     * @example
     * // Get one RagResult
     * const ragResult = await prisma.ragResult.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RagResultFindFirstOrThrowArgs>(args?: SelectSubset<T, RagResultFindFirstOrThrowArgs<ExtArgs>>): Prisma__RagResultClient<$Result.GetResult<Prisma.$RagResultPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RagResults that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RagResultFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RagResults
     * const ragResults = await prisma.ragResult.findMany()
     * 
     * // Get first 10 RagResults
     * const ragResults = await prisma.ragResult.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const ragResultWithIdOnly = await prisma.ragResult.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RagResultFindManyArgs>(args?: SelectSubset<T, RagResultFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RagResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RagResult.
     * @param {RagResultCreateArgs} args - Arguments to create a RagResult.
     * @example
     * // Create one RagResult
     * const RagResult = await prisma.ragResult.create({
     *   data: {
     *     // ... data to create a RagResult
     *   }
     * })
     * 
     */
    create<T extends RagResultCreateArgs>(args: SelectSubset<T, RagResultCreateArgs<ExtArgs>>): Prisma__RagResultClient<$Result.GetResult<Prisma.$RagResultPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RagResults.
     * @param {RagResultCreateManyArgs} args - Arguments to create many RagResults.
     * @example
     * // Create many RagResults
     * const ragResult = await prisma.ragResult.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RagResultCreateManyArgs>(args?: SelectSubset<T, RagResultCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RagResults and returns the data saved in the database.
     * @param {RagResultCreateManyAndReturnArgs} args - Arguments to create many RagResults.
     * @example
     * // Create many RagResults
     * const ragResult = await prisma.ragResult.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RagResults and only return the `id`
     * const ragResultWithIdOnly = await prisma.ragResult.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RagResultCreateManyAndReturnArgs>(args?: SelectSubset<T, RagResultCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RagResultPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a RagResult.
     * @param {RagResultDeleteArgs} args - Arguments to delete one RagResult.
     * @example
     * // Delete one RagResult
     * const RagResult = await prisma.ragResult.delete({
     *   where: {
     *     // ... filter to delete one RagResult
     *   }
     * })
     * 
     */
    delete<T extends RagResultDeleteArgs>(args: SelectSubset<T, RagResultDeleteArgs<ExtArgs>>): Prisma__RagResultClient<$Result.GetResult<Prisma.$RagResultPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RagResult.
     * @param {RagResultUpdateArgs} args - Arguments to update one RagResult.
     * @example
     * // Update one RagResult
     * const ragResult = await prisma.ragResult.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RagResultUpdateArgs>(args: SelectSubset<T, RagResultUpdateArgs<ExtArgs>>): Prisma__RagResultClient<$Result.GetResult<Prisma.$RagResultPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RagResults.
     * @param {RagResultDeleteManyArgs} args - Arguments to filter RagResults to delete.
     * @example
     * // Delete a few RagResults
     * const { count } = await prisma.ragResult.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RagResultDeleteManyArgs>(args?: SelectSubset<T, RagResultDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RagResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RagResultUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RagResults
     * const ragResult = await prisma.ragResult.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RagResultUpdateManyArgs>(args: SelectSubset<T, RagResultUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RagResults and returns the data updated in the database.
     * @param {RagResultUpdateManyAndReturnArgs} args - Arguments to update many RagResults.
     * @example
     * // Update many RagResults
     * const ragResult = await prisma.ragResult.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more RagResults and only return the `id`
     * const ragResultWithIdOnly = await prisma.ragResult.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RagResultUpdateManyAndReturnArgs>(args: SelectSubset<T, RagResultUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RagResultPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one RagResult.
     * @param {RagResultUpsertArgs} args - Arguments to update or create a RagResult.
     * @example
     * // Update or create a RagResult
     * const ragResult = await prisma.ragResult.upsert({
     *   create: {
     *     // ... data to create a RagResult
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RagResult we want to update
     *   }
     * })
     */
    upsert<T extends RagResultUpsertArgs>(args: SelectSubset<T, RagResultUpsertArgs<ExtArgs>>): Prisma__RagResultClient<$Result.GetResult<Prisma.$RagResultPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RagResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RagResultCountArgs} args - Arguments to filter RagResults to count.
     * @example
     * // Count the number of RagResults
     * const count = await prisma.ragResult.count({
     *   where: {
     *     // ... the filter for the RagResults we want to count
     *   }
     * })
    **/
    count<T extends RagResultCountArgs>(
      args?: Subset<T, RagResultCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RagResultCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RagResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RagResultAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RagResultAggregateArgs>(args: Subset<T, RagResultAggregateArgs>): Prisma.PrismaPromise<GetRagResultAggregateType<T>>

    /**
     * Group by RagResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RagResultGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RagResultGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RagResultGroupByArgs['orderBy'] }
        : { orderBy?: RagResultGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RagResultGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRagResultGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RagResult model
   */
  readonly fields: RagResultFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RagResult.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RagResultClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    query<T extends RagQueryDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RagQueryDefaultArgs<ExtArgs>>): Prisma__RagQueryClient<$Result.GetResult<Prisma.$RagQueryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    chunk<T extends DocumentChunkDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DocumentChunkDefaultArgs<ExtArgs>>): Prisma__DocumentChunkClient<$Result.GetResult<Prisma.$DocumentChunkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RagResult model
   */
  interface RagResultFieldRefs {
    readonly id: FieldRef<"RagResult", 'String'>
    readonly query_id: FieldRef<"RagResult", 'String'>
    readonly chunk_id: FieldRef<"RagResult", 'String'>
    readonly score: FieldRef<"RagResult", 'Float'>
    readonly rerank_score: FieldRef<"RagResult", 'Float'>
  }
    

  // Custom InputTypes
  /**
   * RagResult findUnique
   */
  export type RagResultFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagResult
     */
    select?: RagResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RagResult
     */
    omit?: RagResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RagResultInclude<ExtArgs> | null
    /**
     * Filter, which RagResult to fetch.
     */
    where: RagResultWhereUniqueInput
  }

  /**
   * RagResult findUniqueOrThrow
   */
  export type RagResultFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagResult
     */
    select?: RagResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RagResult
     */
    omit?: RagResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RagResultInclude<ExtArgs> | null
    /**
     * Filter, which RagResult to fetch.
     */
    where: RagResultWhereUniqueInput
  }

  /**
   * RagResult findFirst
   */
  export type RagResultFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagResult
     */
    select?: RagResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RagResult
     */
    omit?: RagResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RagResultInclude<ExtArgs> | null
    /**
     * Filter, which RagResult to fetch.
     */
    where?: RagResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RagResults to fetch.
     */
    orderBy?: RagResultOrderByWithRelationInput | RagResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RagResults.
     */
    cursor?: RagResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RagResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RagResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RagResults.
     */
    distinct?: RagResultScalarFieldEnum | RagResultScalarFieldEnum[]
  }

  /**
   * RagResult findFirstOrThrow
   */
  export type RagResultFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagResult
     */
    select?: RagResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RagResult
     */
    omit?: RagResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RagResultInclude<ExtArgs> | null
    /**
     * Filter, which RagResult to fetch.
     */
    where?: RagResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RagResults to fetch.
     */
    orderBy?: RagResultOrderByWithRelationInput | RagResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RagResults.
     */
    cursor?: RagResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RagResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RagResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RagResults.
     */
    distinct?: RagResultScalarFieldEnum | RagResultScalarFieldEnum[]
  }

  /**
   * RagResult findMany
   */
  export type RagResultFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagResult
     */
    select?: RagResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RagResult
     */
    omit?: RagResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RagResultInclude<ExtArgs> | null
    /**
     * Filter, which RagResults to fetch.
     */
    where?: RagResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RagResults to fetch.
     */
    orderBy?: RagResultOrderByWithRelationInput | RagResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RagResults.
     */
    cursor?: RagResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RagResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RagResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RagResults.
     */
    distinct?: RagResultScalarFieldEnum | RagResultScalarFieldEnum[]
  }

  /**
   * RagResult create
   */
  export type RagResultCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagResult
     */
    select?: RagResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RagResult
     */
    omit?: RagResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RagResultInclude<ExtArgs> | null
    /**
     * The data needed to create a RagResult.
     */
    data: XOR<RagResultCreateInput, RagResultUncheckedCreateInput>
  }

  /**
   * RagResult createMany
   */
  export type RagResultCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RagResults.
     */
    data: RagResultCreateManyInput | RagResultCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RagResult createManyAndReturn
   */
  export type RagResultCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagResult
     */
    select?: RagResultSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RagResult
     */
    omit?: RagResultOmit<ExtArgs> | null
    /**
     * The data used to create many RagResults.
     */
    data: RagResultCreateManyInput | RagResultCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RagResultIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * RagResult update
   */
  export type RagResultUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagResult
     */
    select?: RagResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RagResult
     */
    omit?: RagResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RagResultInclude<ExtArgs> | null
    /**
     * The data needed to update a RagResult.
     */
    data: XOR<RagResultUpdateInput, RagResultUncheckedUpdateInput>
    /**
     * Choose, which RagResult to update.
     */
    where: RagResultWhereUniqueInput
  }

  /**
   * RagResult updateMany
   */
  export type RagResultUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RagResults.
     */
    data: XOR<RagResultUpdateManyMutationInput, RagResultUncheckedUpdateManyInput>
    /**
     * Filter which RagResults to update
     */
    where?: RagResultWhereInput
    /**
     * Limit how many RagResults to update.
     */
    limit?: number
  }

  /**
   * RagResult updateManyAndReturn
   */
  export type RagResultUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagResult
     */
    select?: RagResultSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RagResult
     */
    omit?: RagResultOmit<ExtArgs> | null
    /**
     * The data used to update RagResults.
     */
    data: XOR<RagResultUpdateManyMutationInput, RagResultUncheckedUpdateManyInput>
    /**
     * Filter which RagResults to update
     */
    where?: RagResultWhereInput
    /**
     * Limit how many RagResults to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RagResultIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * RagResult upsert
   */
  export type RagResultUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagResult
     */
    select?: RagResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RagResult
     */
    omit?: RagResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RagResultInclude<ExtArgs> | null
    /**
     * The filter to search for the RagResult to update in case it exists.
     */
    where: RagResultWhereUniqueInput
    /**
     * In case the RagResult found by the `where` argument doesn't exist, create a new RagResult with this data.
     */
    create: XOR<RagResultCreateInput, RagResultUncheckedCreateInput>
    /**
     * In case the RagResult was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RagResultUpdateInput, RagResultUncheckedUpdateInput>
  }

  /**
   * RagResult delete
   */
  export type RagResultDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagResult
     */
    select?: RagResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RagResult
     */
    omit?: RagResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RagResultInclude<ExtArgs> | null
    /**
     * Filter which RagResult to delete.
     */
    where: RagResultWhereUniqueInput
  }

  /**
   * RagResult deleteMany
   */
  export type RagResultDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RagResults to delete
     */
    where?: RagResultWhereInput
    /**
     * Limit how many RagResults to delete.
     */
    limit?: number
  }

  /**
   * RagResult without action
   */
  export type RagResultDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RagResult
     */
    select?: RagResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RagResult
     */
    omit?: RagResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RagResultInclude<ExtArgs> | null
  }


  /**
   * Model AgentRun
   */

  export type AggregateAgentRun = {
    _count: AgentRunCountAggregateOutputType | null
    _min: AgentRunMinAggregateOutputType | null
    _max: AgentRunMaxAggregateOutputType | null
  }

  export type AgentRunMinAggregateOutputType = {
    id: string | null
    user_id: string | null
    status: string | null
    created_at: Date | null
  }

  export type AgentRunMaxAggregateOutputType = {
    id: string | null
    user_id: string | null
    status: string | null
    created_at: Date | null
  }

  export type AgentRunCountAggregateOutputType = {
    id: number
    user_id: number
    status: number
    plan: number
    result: number
    created_at: number
    _all: number
  }


  export type AgentRunMinAggregateInputType = {
    id?: true
    user_id?: true
    status?: true
    created_at?: true
  }

  export type AgentRunMaxAggregateInputType = {
    id?: true
    user_id?: true
    status?: true
    created_at?: true
  }

  export type AgentRunCountAggregateInputType = {
    id?: true
    user_id?: true
    status?: true
    plan?: true
    result?: true
    created_at?: true
    _all?: true
  }

  export type AgentRunAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AgentRun to aggregate.
     */
    where?: AgentRunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AgentRuns to fetch.
     */
    orderBy?: AgentRunOrderByWithRelationInput | AgentRunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AgentRunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AgentRuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AgentRuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AgentRuns
    **/
    _count?: true | AgentRunCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AgentRunMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AgentRunMaxAggregateInputType
  }

  export type GetAgentRunAggregateType<T extends AgentRunAggregateArgs> = {
        [P in keyof T & keyof AggregateAgentRun]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAgentRun[P]>
      : GetScalarType<T[P], AggregateAgentRun[P]>
  }




  export type AgentRunGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AgentRunWhereInput
    orderBy?: AgentRunOrderByWithAggregationInput | AgentRunOrderByWithAggregationInput[]
    by: AgentRunScalarFieldEnum[] | AgentRunScalarFieldEnum
    having?: AgentRunScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AgentRunCountAggregateInputType | true
    _min?: AgentRunMinAggregateInputType
    _max?: AgentRunMaxAggregateInputType
  }

  export type AgentRunGroupByOutputType = {
    id: string
    user_id: string
    status: string
    plan: JsonValue | null
    result: JsonValue | null
    created_at: Date
    _count: AgentRunCountAggregateOutputType | null
    _min: AgentRunMinAggregateOutputType | null
    _max: AgentRunMaxAggregateOutputType | null
  }

  type GetAgentRunGroupByPayload<T extends AgentRunGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AgentRunGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AgentRunGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AgentRunGroupByOutputType[P]>
            : GetScalarType<T[P], AgentRunGroupByOutputType[P]>
        }
      >
    >


  export type AgentRunSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    status?: boolean
    plan?: boolean
    result?: boolean
    created_at?: boolean
    steps?: boolean | AgentRun$stepsArgs<ExtArgs>
    _count?: boolean | AgentRunCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["agentRun"]>

  export type AgentRunSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    status?: boolean
    plan?: boolean
    result?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["agentRun"]>

  export type AgentRunSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    status?: boolean
    plan?: boolean
    result?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["agentRun"]>

  export type AgentRunSelectScalar = {
    id?: boolean
    user_id?: boolean
    status?: boolean
    plan?: boolean
    result?: boolean
    created_at?: boolean
  }

  export type AgentRunOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "user_id" | "status" | "plan" | "result" | "created_at", ExtArgs["result"]["agentRun"]>
  export type AgentRunInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    steps?: boolean | AgentRun$stepsArgs<ExtArgs>
    _count?: boolean | AgentRunCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AgentRunIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type AgentRunIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $AgentRunPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AgentRun"
    objects: {
      steps: Prisma.$AgentStepPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      user_id: string
      status: string
      plan: Prisma.JsonValue | null
      result: Prisma.JsonValue | null
      created_at: Date
    }, ExtArgs["result"]["agentRun"]>
    composites: {}
  }

  type AgentRunGetPayload<S extends boolean | null | undefined | AgentRunDefaultArgs> = $Result.GetResult<Prisma.$AgentRunPayload, S>

  type AgentRunCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AgentRunFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AgentRunCountAggregateInputType | true
    }

  export interface AgentRunDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AgentRun'], meta: { name: 'AgentRun' } }
    /**
     * Find zero or one AgentRun that matches the filter.
     * @param {AgentRunFindUniqueArgs} args - Arguments to find a AgentRun
     * @example
     * // Get one AgentRun
     * const agentRun = await prisma.agentRun.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AgentRunFindUniqueArgs>(args: SelectSubset<T, AgentRunFindUniqueArgs<ExtArgs>>): Prisma__AgentRunClient<$Result.GetResult<Prisma.$AgentRunPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AgentRun that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AgentRunFindUniqueOrThrowArgs} args - Arguments to find a AgentRun
     * @example
     * // Get one AgentRun
     * const agentRun = await prisma.agentRun.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AgentRunFindUniqueOrThrowArgs>(args: SelectSubset<T, AgentRunFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AgentRunClient<$Result.GetResult<Prisma.$AgentRunPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AgentRun that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentRunFindFirstArgs} args - Arguments to find a AgentRun
     * @example
     * // Get one AgentRun
     * const agentRun = await prisma.agentRun.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AgentRunFindFirstArgs>(args?: SelectSubset<T, AgentRunFindFirstArgs<ExtArgs>>): Prisma__AgentRunClient<$Result.GetResult<Prisma.$AgentRunPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AgentRun that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentRunFindFirstOrThrowArgs} args - Arguments to find a AgentRun
     * @example
     * // Get one AgentRun
     * const agentRun = await prisma.agentRun.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AgentRunFindFirstOrThrowArgs>(args?: SelectSubset<T, AgentRunFindFirstOrThrowArgs<ExtArgs>>): Prisma__AgentRunClient<$Result.GetResult<Prisma.$AgentRunPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AgentRuns that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentRunFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AgentRuns
     * const agentRuns = await prisma.agentRun.findMany()
     * 
     * // Get first 10 AgentRuns
     * const agentRuns = await prisma.agentRun.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const agentRunWithIdOnly = await prisma.agentRun.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AgentRunFindManyArgs>(args?: SelectSubset<T, AgentRunFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AgentRunPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AgentRun.
     * @param {AgentRunCreateArgs} args - Arguments to create a AgentRun.
     * @example
     * // Create one AgentRun
     * const AgentRun = await prisma.agentRun.create({
     *   data: {
     *     // ... data to create a AgentRun
     *   }
     * })
     * 
     */
    create<T extends AgentRunCreateArgs>(args: SelectSubset<T, AgentRunCreateArgs<ExtArgs>>): Prisma__AgentRunClient<$Result.GetResult<Prisma.$AgentRunPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AgentRuns.
     * @param {AgentRunCreateManyArgs} args - Arguments to create many AgentRuns.
     * @example
     * // Create many AgentRuns
     * const agentRun = await prisma.agentRun.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AgentRunCreateManyArgs>(args?: SelectSubset<T, AgentRunCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AgentRuns and returns the data saved in the database.
     * @param {AgentRunCreateManyAndReturnArgs} args - Arguments to create many AgentRuns.
     * @example
     * // Create many AgentRuns
     * const agentRun = await prisma.agentRun.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AgentRuns and only return the `id`
     * const agentRunWithIdOnly = await prisma.agentRun.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AgentRunCreateManyAndReturnArgs>(args?: SelectSubset<T, AgentRunCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AgentRunPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AgentRun.
     * @param {AgentRunDeleteArgs} args - Arguments to delete one AgentRun.
     * @example
     * // Delete one AgentRun
     * const AgentRun = await prisma.agentRun.delete({
     *   where: {
     *     // ... filter to delete one AgentRun
     *   }
     * })
     * 
     */
    delete<T extends AgentRunDeleteArgs>(args: SelectSubset<T, AgentRunDeleteArgs<ExtArgs>>): Prisma__AgentRunClient<$Result.GetResult<Prisma.$AgentRunPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AgentRun.
     * @param {AgentRunUpdateArgs} args - Arguments to update one AgentRun.
     * @example
     * // Update one AgentRun
     * const agentRun = await prisma.agentRun.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AgentRunUpdateArgs>(args: SelectSubset<T, AgentRunUpdateArgs<ExtArgs>>): Prisma__AgentRunClient<$Result.GetResult<Prisma.$AgentRunPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AgentRuns.
     * @param {AgentRunDeleteManyArgs} args - Arguments to filter AgentRuns to delete.
     * @example
     * // Delete a few AgentRuns
     * const { count } = await prisma.agentRun.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AgentRunDeleteManyArgs>(args?: SelectSubset<T, AgentRunDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AgentRuns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentRunUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AgentRuns
     * const agentRun = await prisma.agentRun.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AgentRunUpdateManyArgs>(args: SelectSubset<T, AgentRunUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AgentRuns and returns the data updated in the database.
     * @param {AgentRunUpdateManyAndReturnArgs} args - Arguments to update many AgentRuns.
     * @example
     * // Update many AgentRuns
     * const agentRun = await prisma.agentRun.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AgentRuns and only return the `id`
     * const agentRunWithIdOnly = await prisma.agentRun.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AgentRunUpdateManyAndReturnArgs>(args: SelectSubset<T, AgentRunUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AgentRunPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AgentRun.
     * @param {AgentRunUpsertArgs} args - Arguments to update or create a AgentRun.
     * @example
     * // Update or create a AgentRun
     * const agentRun = await prisma.agentRun.upsert({
     *   create: {
     *     // ... data to create a AgentRun
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AgentRun we want to update
     *   }
     * })
     */
    upsert<T extends AgentRunUpsertArgs>(args: SelectSubset<T, AgentRunUpsertArgs<ExtArgs>>): Prisma__AgentRunClient<$Result.GetResult<Prisma.$AgentRunPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AgentRuns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentRunCountArgs} args - Arguments to filter AgentRuns to count.
     * @example
     * // Count the number of AgentRuns
     * const count = await prisma.agentRun.count({
     *   where: {
     *     // ... the filter for the AgentRuns we want to count
     *   }
     * })
    **/
    count<T extends AgentRunCountArgs>(
      args?: Subset<T, AgentRunCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AgentRunCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AgentRun.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentRunAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AgentRunAggregateArgs>(args: Subset<T, AgentRunAggregateArgs>): Prisma.PrismaPromise<GetAgentRunAggregateType<T>>

    /**
     * Group by AgentRun.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentRunGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AgentRunGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AgentRunGroupByArgs['orderBy'] }
        : { orderBy?: AgentRunGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AgentRunGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAgentRunGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AgentRun model
   */
  readonly fields: AgentRunFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AgentRun.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AgentRunClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    steps<T extends AgentRun$stepsArgs<ExtArgs> = {}>(args?: Subset<T, AgentRun$stepsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AgentStepPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AgentRun model
   */
  interface AgentRunFieldRefs {
    readonly id: FieldRef<"AgentRun", 'String'>
    readonly user_id: FieldRef<"AgentRun", 'String'>
    readonly status: FieldRef<"AgentRun", 'String'>
    readonly plan: FieldRef<"AgentRun", 'Json'>
    readonly result: FieldRef<"AgentRun", 'Json'>
    readonly created_at: FieldRef<"AgentRun", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AgentRun findUnique
   */
  export type AgentRunFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentRun
     */
    select?: AgentRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentRun
     */
    omit?: AgentRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentRunInclude<ExtArgs> | null
    /**
     * Filter, which AgentRun to fetch.
     */
    where: AgentRunWhereUniqueInput
  }

  /**
   * AgentRun findUniqueOrThrow
   */
  export type AgentRunFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentRun
     */
    select?: AgentRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentRun
     */
    omit?: AgentRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentRunInclude<ExtArgs> | null
    /**
     * Filter, which AgentRun to fetch.
     */
    where: AgentRunWhereUniqueInput
  }

  /**
   * AgentRun findFirst
   */
  export type AgentRunFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentRun
     */
    select?: AgentRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentRun
     */
    omit?: AgentRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentRunInclude<ExtArgs> | null
    /**
     * Filter, which AgentRun to fetch.
     */
    where?: AgentRunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AgentRuns to fetch.
     */
    orderBy?: AgentRunOrderByWithRelationInput | AgentRunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AgentRuns.
     */
    cursor?: AgentRunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AgentRuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AgentRuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AgentRuns.
     */
    distinct?: AgentRunScalarFieldEnum | AgentRunScalarFieldEnum[]
  }

  /**
   * AgentRun findFirstOrThrow
   */
  export type AgentRunFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentRun
     */
    select?: AgentRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentRun
     */
    omit?: AgentRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentRunInclude<ExtArgs> | null
    /**
     * Filter, which AgentRun to fetch.
     */
    where?: AgentRunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AgentRuns to fetch.
     */
    orderBy?: AgentRunOrderByWithRelationInput | AgentRunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AgentRuns.
     */
    cursor?: AgentRunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AgentRuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AgentRuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AgentRuns.
     */
    distinct?: AgentRunScalarFieldEnum | AgentRunScalarFieldEnum[]
  }

  /**
   * AgentRun findMany
   */
  export type AgentRunFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentRun
     */
    select?: AgentRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentRun
     */
    omit?: AgentRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentRunInclude<ExtArgs> | null
    /**
     * Filter, which AgentRuns to fetch.
     */
    where?: AgentRunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AgentRuns to fetch.
     */
    orderBy?: AgentRunOrderByWithRelationInput | AgentRunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AgentRuns.
     */
    cursor?: AgentRunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AgentRuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AgentRuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AgentRuns.
     */
    distinct?: AgentRunScalarFieldEnum | AgentRunScalarFieldEnum[]
  }

  /**
   * AgentRun create
   */
  export type AgentRunCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentRun
     */
    select?: AgentRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentRun
     */
    omit?: AgentRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentRunInclude<ExtArgs> | null
    /**
     * The data needed to create a AgentRun.
     */
    data: XOR<AgentRunCreateInput, AgentRunUncheckedCreateInput>
  }

  /**
   * AgentRun createMany
   */
  export type AgentRunCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AgentRuns.
     */
    data: AgentRunCreateManyInput | AgentRunCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AgentRun createManyAndReturn
   */
  export type AgentRunCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentRun
     */
    select?: AgentRunSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AgentRun
     */
    omit?: AgentRunOmit<ExtArgs> | null
    /**
     * The data used to create many AgentRuns.
     */
    data: AgentRunCreateManyInput | AgentRunCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AgentRun update
   */
  export type AgentRunUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentRun
     */
    select?: AgentRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentRun
     */
    omit?: AgentRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentRunInclude<ExtArgs> | null
    /**
     * The data needed to update a AgentRun.
     */
    data: XOR<AgentRunUpdateInput, AgentRunUncheckedUpdateInput>
    /**
     * Choose, which AgentRun to update.
     */
    where: AgentRunWhereUniqueInput
  }

  /**
   * AgentRun updateMany
   */
  export type AgentRunUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AgentRuns.
     */
    data: XOR<AgentRunUpdateManyMutationInput, AgentRunUncheckedUpdateManyInput>
    /**
     * Filter which AgentRuns to update
     */
    where?: AgentRunWhereInput
    /**
     * Limit how many AgentRuns to update.
     */
    limit?: number
  }

  /**
   * AgentRun updateManyAndReturn
   */
  export type AgentRunUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentRun
     */
    select?: AgentRunSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AgentRun
     */
    omit?: AgentRunOmit<ExtArgs> | null
    /**
     * The data used to update AgentRuns.
     */
    data: XOR<AgentRunUpdateManyMutationInput, AgentRunUncheckedUpdateManyInput>
    /**
     * Filter which AgentRuns to update
     */
    where?: AgentRunWhereInput
    /**
     * Limit how many AgentRuns to update.
     */
    limit?: number
  }

  /**
   * AgentRun upsert
   */
  export type AgentRunUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentRun
     */
    select?: AgentRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentRun
     */
    omit?: AgentRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentRunInclude<ExtArgs> | null
    /**
     * The filter to search for the AgentRun to update in case it exists.
     */
    where: AgentRunWhereUniqueInput
    /**
     * In case the AgentRun found by the `where` argument doesn't exist, create a new AgentRun with this data.
     */
    create: XOR<AgentRunCreateInput, AgentRunUncheckedCreateInput>
    /**
     * In case the AgentRun was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AgentRunUpdateInput, AgentRunUncheckedUpdateInput>
  }

  /**
   * AgentRun delete
   */
  export type AgentRunDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentRun
     */
    select?: AgentRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentRun
     */
    omit?: AgentRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentRunInclude<ExtArgs> | null
    /**
     * Filter which AgentRun to delete.
     */
    where: AgentRunWhereUniqueInput
  }

  /**
   * AgentRun deleteMany
   */
  export type AgentRunDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AgentRuns to delete
     */
    where?: AgentRunWhereInput
    /**
     * Limit how many AgentRuns to delete.
     */
    limit?: number
  }

  /**
   * AgentRun.steps
   */
  export type AgentRun$stepsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentStep
     */
    select?: AgentStepSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentStep
     */
    omit?: AgentStepOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentStepInclude<ExtArgs> | null
    where?: AgentStepWhereInput
    orderBy?: AgentStepOrderByWithRelationInput | AgentStepOrderByWithRelationInput[]
    cursor?: AgentStepWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AgentStepScalarFieldEnum | AgentStepScalarFieldEnum[]
  }

  /**
   * AgentRun without action
   */
  export type AgentRunDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentRun
     */
    select?: AgentRunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentRun
     */
    omit?: AgentRunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentRunInclude<ExtArgs> | null
  }


  /**
   * Model AgentStep
   */

  export type AggregateAgentStep = {
    _count: AgentStepCountAggregateOutputType | null
    _avg: AgentStepAvgAggregateOutputType | null
    _sum: AgentStepSumAggregateOutputType | null
    _min: AgentStepMinAggregateOutputType | null
    _max: AgentStepMaxAggregateOutputType | null
  }

  export type AgentStepAvgAggregateOutputType = {
    latency_ms: number | null
  }

  export type AgentStepSumAggregateOutputType = {
    latency_ms: number | null
  }

  export type AgentStepMinAggregateOutputType = {
    id: string | null
    run_id: string | null
    step_type: string | null
    latency_ms: number | null
    created_at: Date | null
  }

  export type AgentStepMaxAggregateOutputType = {
    id: string | null
    run_id: string | null
    step_type: string | null
    latency_ms: number | null
    created_at: Date | null
  }

  export type AgentStepCountAggregateOutputType = {
    id: number
    run_id: number
    step_type: number
    input: number
    output: number
    latency_ms: number
    created_at: number
    _all: number
  }


  export type AgentStepAvgAggregateInputType = {
    latency_ms?: true
  }

  export type AgentStepSumAggregateInputType = {
    latency_ms?: true
  }

  export type AgentStepMinAggregateInputType = {
    id?: true
    run_id?: true
    step_type?: true
    latency_ms?: true
    created_at?: true
  }

  export type AgentStepMaxAggregateInputType = {
    id?: true
    run_id?: true
    step_type?: true
    latency_ms?: true
    created_at?: true
  }

  export type AgentStepCountAggregateInputType = {
    id?: true
    run_id?: true
    step_type?: true
    input?: true
    output?: true
    latency_ms?: true
    created_at?: true
    _all?: true
  }

  export type AgentStepAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AgentStep to aggregate.
     */
    where?: AgentStepWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AgentSteps to fetch.
     */
    orderBy?: AgentStepOrderByWithRelationInput | AgentStepOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AgentStepWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AgentSteps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AgentSteps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AgentSteps
    **/
    _count?: true | AgentStepCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AgentStepAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AgentStepSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AgentStepMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AgentStepMaxAggregateInputType
  }

  export type GetAgentStepAggregateType<T extends AgentStepAggregateArgs> = {
        [P in keyof T & keyof AggregateAgentStep]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAgentStep[P]>
      : GetScalarType<T[P], AggregateAgentStep[P]>
  }




  export type AgentStepGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AgentStepWhereInput
    orderBy?: AgentStepOrderByWithAggregationInput | AgentStepOrderByWithAggregationInput[]
    by: AgentStepScalarFieldEnum[] | AgentStepScalarFieldEnum
    having?: AgentStepScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AgentStepCountAggregateInputType | true
    _avg?: AgentStepAvgAggregateInputType
    _sum?: AgentStepSumAggregateInputType
    _min?: AgentStepMinAggregateInputType
    _max?: AgentStepMaxAggregateInputType
  }

  export type AgentStepGroupByOutputType = {
    id: string
    run_id: string
    step_type: string
    input: JsonValue | null
    output: JsonValue | null
    latency_ms: number
    created_at: Date
    _count: AgentStepCountAggregateOutputType | null
    _avg: AgentStepAvgAggregateOutputType | null
    _sum: AgentStepSumAggregateOutputType | null
    _min: AgentStepMinAggregateOutputType | null
    _max: AgentStepMaxAggregateOutputType | null
  }

  type GetAgentStepGroupByPayload<T extends AgentStepGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AgentStepGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AgentStepGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AgentStepGroupByOutputType[P]>
            : GetScalarType<T[P], AgentStepGroupByOutputType[P]>
        }
      >
    >


  export type AgentStepSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    run_id?: boolean
    step_type?: boolean
    input?: boolean
    output?: boolean
    latency_ms?: boolean
    created_at?: boolean
    run?: boolean | AgentRunDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["agentStep"]>

  export type AgentStepSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    run_id?: boolean
    step_type?: boolean
    input?: boolean
    output?: boolean
    latency_ms?: boolean
    created_at?: boolean
    run?: boolean | AgentRunDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["agentStep"]>

  export type AgentStepSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    run_id?: boolean
    step_type?: boolean
    input?: boolean
    output?: boolean
    latency_ms?: boolean
    created_at?: boolean
    run?: boolean | AgentRunDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["agentStep"]>

  export type AgentStepSelectScalar = {
    id?: boolean
    run_id?: boolean
    step_type?: boolean
    input?: boolean
    output?: boolean
    latency_ms?: boolean
    created_at?: boolean
  }

  export type AgentStepOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "run_id" | "step_type" | "input" | "output" | "latency_ms" | "created_at", ExtArgs["result"]["agentStep"]>
  export type AgentStepInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    run?: boolean | AgentRunDefaultArgs<ExtArgs>
  }
  export type AgentStepIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    run?: boolean | AgentRunDefaultArgs<ExtArgs>
  }
  export type AgentStepIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    run?: boolean | AgentRunDefaultArgs<ExtArgs>
  }

  export type $AgentStepPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AgentStep"
    objects: {
      run: Prisma.$AgentRunPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      run_id: string
      step_type: string
      input: Prisma.JsonValue | null
      output: Prisma.JsonValue | null
      latency_ms: number
      created_at: Date
    }, ExtArgs["result"]["agentStep"]>
    composites: {}
  }

  type AgentStepGetPayload<S extends boolean | null | undefined | AgentStepDefaultArgs> = $Result.GetResult<Prisma.$AgentStepPayload, S>

  type AgentStepCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AgentStepFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AgentStepCountAggregateInputType | true
    }

  export interface AgentStepDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AgentStep'], meta: { name: 'AgentStep' } }
    /**
     * Find zero or one AgentStep that matches the filter.
     * @param {AgentStepFindUniqueArgs} args - Arguments to find a AgentStep
     * @example
     * // Get one AgentStep
     * const agentStep = await prisma.agentStep.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AgentStepFindUniqueArgs>(args: SelectSubset<T, AgentStepFindUniqueArgs<ExtArgs>>): Prisma__AgentStepClient<$Result.GetResult<Prisma.$AgentStepPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AgentStep that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AgentStepFindUniqueOrThrowArgs} args - Arguments to find a AgentStep
     * @example
     * // Get one AgentStep
     * const agentStep = await prisma.agentStep.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AgentStepFindUniqueOrThrowArgs>(args: SelectSubset<T, AgentStepFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AgentStepClient<$Result.GetResult<Prisma.$AgentStepPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AgentStep that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentStepFindFirstArgs} args - Arguments to find a AgentStep
     * @example
     * // Get one AgentStep
     * const agentStep = await prisma.agentStep.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AgentStepFindFirstArgs>(args?: SelectSubset<T, AgentStepFindFirstArgs<ExtArgs>>): Prisma__AgentStepClient<$Result.GetResult<Prisma.$AgentStepPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AgentStep that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentStepFindFirstOrThrowArgs} args - Arguments to find a AgentStep
     * @example
     * // Get one AgentStep
     * const agentStep = await prisma.agentStep.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AgentStepFindFirstOrThrowArgs>(args?: SelectSubset<T, AgentStepFindFirstOrThrowArgs<ExtArgs>>): Prisma__AgentStepClient<$Result.GetResult<Prisma.$AgentStepPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AgentSteps that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentStepFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AgentSteps
     * const agentSteps = await prisma.agentStep.findMany()
     * 
     * // Get first 10 AgentSteps
     * const agentSteps = await prisma.agentStep.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const agentStepWithIdOnly = await prisma.agentStep.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AgentStepFindManyArgs>(args?: SelectSubset<T, AgentStepFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AgentStepPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AgentStep.
     * @param {AgentStepCreateArgs} args - Arguments to create a AgentStep.
     * @example
     * // Create one AgentStep
     * const AgentStep = await prisma.agentStep.create({
     *   data: {
     *     // ... data to create a AgentStep
     *   }
     * })
     * 
     */
    create<T extends AgentStepCreateArgs>(args: SelectSubset<T, AgentStepCreateArgs<ExtArgs>>): Prisma__AgentStepClient<$Result.GetResult<Prisma.$AgentStepPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AgentSteps.
     * @param {AgentStepCreateManyArgs} args - Arguments to create many AgentSteps.
     * @example
     * // Create many AgentSteps
     * const agentStep = await prisma.agentStep.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AgentStepCreateManyArgs>(args?: SelectSubset<T, AgentStepCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AgentSteps and returns the data saved in the database.
     * @param {AgentStepCreateManyAndReturnArgs} args - Arguments to create many AgentSteps.
     * @example
     * // Create many AgentSteps
     * const agentStep = await prisma.agentStep.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AgentSteps and only return the `id`
     * const agentStepWithIdOnly = await prisma.agentStep.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AgentStepCreateManyAndReturnArgs>(args?: SelectSubset<T, AgentStepCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AgentStepPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AgentStep.
     * @param {AgentStepDeleteArgs} args - Arguments to delete one AgentStep.
     * @example
     * // Delete one AgentStep
     * const AgentStep = await prisma.agentStep.delete({
     *   where: {
     *     // ... filter to delete one AgentStep
     *   }
     * })
     * 
     */
    delete<T extends AgentStepDeleteArgs>(args: SelectSubset<T, AgentStepDeleteArgs<ExtArgs>>): Prisma__AgentStepClient<$Result.GetResult<Prisma.$AgentStepPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AgentStep.
     * @param {AgentStepUpdateArgs} args - Arguments to update one AgentStep.
     * @example
     * // Update one AgentStep
     * const agentStep = await prisma.agentStep.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AgentStepUpdateArgs>(args: SelectSubset<T, AgentStepUpdateArgs<ExtArgs>>): Prisma__AgentStepClient<$Result.GetResult<Prisma.$AgentStepPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AgentSteps.
     * @param {AgentStepDeleteManyArgs} args - Arguments to filter AgentSteps to delete.
     * @example
     * // Delete a few AgentSteps
     * const { count } = await prisma.agentStep.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AgentStepDeleteManyArgs>(args?: SelectSubset<T, AgentStepDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AgentSteps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentStepUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AgentSteps
     * const agentStep = await prisma.agentStep.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AgentStepUpdateManyArgs>(args: SelectSubset<T, AgentStepUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AgentSteps and returns the data updated in the database.
     * @param {AgentStepUpdateManyAndReturnArgs} args - Arguments to update many AgentSteps.
     * @example
     * // Update many AgentSteps
     * const agentStep = await prisma.agentStep.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AgentSteps and only return the `id`
     * const agentStepWithIdOnly = await prisma.agentStep.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AgentStepUpdateManyAndReturnArgs>(args: SelectSubset<T, AgentStepUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AgentStepPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AgentStep.
     * @param {AgentStepUpsertArgs} args - Arguments to update or create a AgentStep.
     * @example
     * // Update or create a AgentStep
     * const agentStep = await prisma.agentStep.upsert({
     *   create: {
     *     // ... data to create a AgentStep
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AgentStep we want to update
     *   }
     * })
     */
    upsert<T extends AgentStepUpsertArgs>(args: SelectSubset<T, AgentStepUpsertArgs<ExtArgs>>): Prisma__AgentStepClient<$Result.GetResult<Prisma.$AgentStepPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AgentSteps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentStepCountArgs} args - Arguments to filter AgentSteps to count.
     * @example
     * // Count the number of AgentSteps
     * const count = await prisma.agentStep.count({
     *   where: {
     *     // ... the filter for the AgentSteps we want to count
     *   }
     * })
    **/
    count<T extends AgentStepCountArgs>(
      args?: Subset<T, AgentStepCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AgentStepCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AgentStep.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentStepAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AgentStepAggregateArgs>(args: Subset<T, AgentStepAggregateArgs>): Prisma.PrismaPromise<GetAgentStepAggregateType<T>>

    /**
     * Group by AgentStep.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AgentStepGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AgentStepGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AgentStepGroupByArgs['orderBy'] }
        : { orderBy?: AgentStepGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AgentStepGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAgentStepGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AgentStep model
   */
  readonly fields: AgentStepFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AgentStep.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AgentStepClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    run<T extends AgentRunDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AgentRunDefaultArgs<ExtArgs>>): Prisma__AgentRunClient<$Result.GetResult<Prisma.$AgentRunPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AgentStep model
   */
  interface AgentStepFieldRefs {
    readonly id: FieldRef<"AgentStep", 'String'>
    readonly run_id: FieldRef<"AgentStep", 'String'>
    readonly step_type: FieldRef<"AgentStep", 'String'>
    readonly input: FieldRef<"AgentStep", 'Json'>
    readonly output: FieldRef<"AgentStep", 'Json'>
    readonly latency_ms: FieldRef<"AgentStep", 'Int'>
    readonly created_at: FieldRef<"AgentStep", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AgentStep findUnique
   */
  export type AgentStepFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentStep
     */
    select?: AgentStepSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentStep
     */
    omit?: AgentStepOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentStepInclude<ExtArgs> | null
    /**
     * Filter, which AgentStep to fetch.
     */
    where: AgentStepWhereUniqueInput
  }

  /**
   * AgentStep findUniqueOrThrow
   */
  export type AgentStepFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentStep
     */
    select?: AgentStepSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentStep
     */
    omit?: AgentStepOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentStepInclude<ExtArgs> | null
    /**
     * Filter, which AgentStep to fetch.
     */
    where: AgentStepWhereUniqueInput
  }

  /**
   * AgentStep findFirst
   */
  export type AgentStepFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentStep
     */
    select?: AgentStepSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentStep
     */
    omit?: AgentStepOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentStepInclude<ExtArgs> | null
    /**
     * Filter, which AgentStep to fetch.
     */
    where?: AgentStepWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AgentSteps to fetch.
     */
    orderBy?: AgentStepOrderByWithRelationInput | AgentStepOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AgentSteps.
     */
    cursor?: AgentStepWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AgentSteps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AgentSteps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AgentSteps.
     */
    distinct?: AgentStepScalarFieldEnum | AgentStepScalarFieldEnum[]
  }

  /**
   * AgentStep findFirstOrThrow
   */
  export type AgentStepFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentStep
     */
    select?: AgentStepSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentStep
     */
    omit?: AgentStepOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentStepInclude<ExtArgs> | null
    /**
     * Filter, which AgentStep to fetch.
     */
    where?: AgentStepWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AgentSteps to fetch.
     */
    orderBy?: AgentStepOrderByWithRelationInput | AgentStepOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AgentSteps.
     */
    cursor?: AgentStepWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AgentSteps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AgentSteps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AgentSteps.
     */
    distinct?: AgentStepScalarFieldEnum | AgentStepScalarFieldEnum[]
  }

  /**
   * AgentStep findMany
   */
  export type AgentStepFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentStep
     */
    select?: AgentStepSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentStep
     */
    omit?: AgentStepOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentStepInclude<ExtArgs> | null
    /**
     * Filter, which AgentSteps to fetch.
     */
    where?: AgentStepWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AgentSteps to fetch.
     */
    orderBy?: AgentStepOrderByWithRelationInput | AgentStepOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AgentSteps.
     */
    cursor?: AgentStepWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AgentSteps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AgentSteps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AgentSteps.
     */
    distinct?: AgentStepScalarFieldEnum | AgentStepScalarFieldEnum[]
  }

  /**
   * AgentStep create
   */
  export type AgentStepCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentStep
     */
    select?: AgentStepSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentStep
     */
    omit?: AgentStepOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentStepInclude<ExtArgs> | null
    /**
     * The data needed to create a AgentStep.
     */
    data: XOR<AgentStepCreateInput, AgentStepUncheckedCreateInput>
  }

  /**
   * AgentStep createMany
   */
  export type AgentStepCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AgentSteps.
     */
    data: AgentStepCreateManyInput | AgentStepCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AgentStep createManyAndReturn
   */
  export type AgentStepCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentStep
     */
    select?: AgentStepSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AgentStep
     */
    omit?: AgentStepOmit<ExtArgs> | null
    /**
     * The data used to create many AgentSteps.
     */
    data: AgentStepCreateManyInput | AgentStepCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentStepIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AgentStep update
   */
  export type AgentStepUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentStep
     */
    select?: AgentStepSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentStep
     */
    omit?: AgentStepOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentStepInclude<ExtArgs> | null
    /**
     * The data needed to update a AgentStep.
     */
    data: XOR<AgentStepUpdateInput, AgentStepUncheckedUpdateInput>
    /**
     * Choose, which AgentStep to update.
     */
    where: AgentStepWhereUniqueInput
  }

  /**
   * AgentStep updateMany
   */
  export type AgentStepUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AgentSteps.
     */
    data: XOR<AgentStepUpdateManyMutationInput, AgentStepUncheckedUpdateManyInput>
    /**
     * Filter which AgentSteps to update
     */
    where?: AgentStepWhereInput
    /**
     * Limit how many AgentSteps to update.
     */
    limit?: number
  }

  /**
   * AgentStep updateManyAndReturn
   */
  export type AgentStepUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentStep
     */
    select?: AgentStepSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AgentStep
     */
    omit?: AgentStepOmit<ExtArgs> | null
    /**
     * The data used to update AgentSteps.
     */
    data: XOR<AgentStepUpdateManyMutationInput, AgentStepUncheckedUpdateManyInput>
    /**
     * Filter which AgentSteps to update
     */
    where?: AgentStepWhereInput
    /**
     * Limit how many AgentSteps to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentStepIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * AgentStep upsert
   */
  export type AgentStepUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentStep
     */
    select?: AgentStepSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentStep
     */
    omit?: AgentStepOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentStepInclude<ExtArgs> | null
    /**
     * The filter to search for the AgentStep to update in case it exists.
     */
    where: AgentStepWhereUniqueInput
    /**
     * In case the AgentStep found by the `where` argument doesn't exist, create a new AgentStep with this data.
     */
    create: XOR<AgentStepCreateInput, AgentStepUncheckedCreateInput>
    /**
     * In case the AgentStep was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AgentStepUpdateInput, AgentStepUncheckedUpdateInput>
  }

  /**
   * AgentStep delete
   */
  export type AgentStepDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentStep
     */
    select?: AgentStepSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentStep
     */
    omit?: AgentStepOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentStepInclude<ExtArgs> | null
    /**
     * Filter which AgentStep to delete.
     */
    where: AgentStepWhereUniqueInput
  }

  /**
   * AgentStep deleteMany
   */
  export type AgentStepDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AgentSteps to delete
     */
    where?: AgentStepWhereInput
    /**
     * Limit how many AgentSteps to delete.
     */
    limit?: number
  }

  /**
   * AgentStep without action
   */
  export type AgentStepDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AgentStep
     */
    select?: AgentStepSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AgentStep
     */
    omit?: AgentStepOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AgentStepInclude<ExtArgs> | null
  }


  /**
   * Model Session
   */

  export type AggregateSession = {
    _count: SessionCountAggregateOutputType | null
    _min: SessionMinAggregateOutputType | null
    _max: SessionMaxAggregateOutputType | null
  }

  export type SessionMinAggregateOutputType = {
    id: string | null
    user_id: string | null
    started_at: Date | null
    ended_at: Date | null
  }

  export type SessionMaxAggregateOutputType = {
    id: string | null
    user_id: string | null
    started_at: Date | null
    ended_at: Date | null
  }

  export type SessionCountAggregateOutputType = {
    id: number
    user_id: number
    started_at: number
    ended_at: number
    _all: number
  }


  export type SessionMinAggregateInputType = {
    id?: true
    user_id?: true
    started_at?: true
    ended_at?: true
  }

  export type SessionMaxAggregateInputType = {
    id?: true
    user_id?: true
    started_at?: true
    ended_at?: true
  }

  export type SessionCountAggregateInputType = {
    id?: true
    user_id?: true
    started_at?: true
    ended_at?: true
    _all?: true
  }

  export type SessionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Session to aggregate.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Sessions
    **/
    _count?: true | SessionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SessionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SessionMaxAggregateInputType
  }

  export type GetSessionAggregateType<T extends SessionAggregateArgs> = {
        [P in keyof T & keyof AggregateSession]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSession[P]>
      : GetScalarType<T[P], AggregateSession[P]>
  }




  export type SessionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SessionWhereInput
    orderBy?: SessionOrderByWithAggregationInput | SessionOrderByWithAggregationInput[]
    by: SessionScalarFieldEnum[] | SessionScalarFieldEnum
    having?: SessionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SessionCountAggregateInputType | true
    _min?: SessionMinAggregateInputType
    _max?: SessionMaxAggregateInputType
  }

  export type SessionGroupByOutputType = {
    id: string
    user_id: string
    started_at: Date
    ended_at: Date | null
    _count: SessionCountAggregateOutputType | null
    _min: SessionMinAggregateOutputType | null
    _max: SessionMaxAggregateOutputType | null
  }

  type GetSessionGroupByPayload<T extends SessionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SessionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SessionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SessionGroupByOutputType[P]>
            : GetScalarType<T[P], SessionGroupByOutputType[P]>
        }
      >
    >


  export type SessionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    started_at?: boolean
    ended_at?: boolean
  }, ExtArgs["result"]["session"]>

  export type SessionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    started_at?: boolean
    ended_at?: boolean
  }, ExtArgs["result"]["session"]>

  export type SessionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    started_at?: boolean
    ended_at?: boolean
  }, ExtArgs["result"]["session"]>

  export type SessionSelectScalar = {
    id?: boolean
    user_id?: boolean
    started_at?: boolean
    ended_at?: boolean
  }

  export type SessionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "user_id" | "started_at" | "ended_at", ExtArgs["result"]["session"]>

  export type $SessionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Session"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      user_id: string
      started_at: Date
      ended_at: Date | null
    }, ExtArgs["result"]["session"]>
    composites: {}
  }

  type SessionGetPayload<S extends boolean | null | undefined | SessionDefaultArgs> = $Result.GetResult<Prisma.$SessionPayload, S>

  type SessionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SessionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SessionCountAggregateInputType | true
    }

  export interface SessionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Session'], meta: { name: 'Session' } }
    /**
     * Find zero or one Session that matches the filter.
     * @param {SessionFindUniqueArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SessionFindUniqueArgs>(args: SelectSubset<T, SessionFindUniqueArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Session that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SessionFindUniqueOrThrowArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SessionFindUniqueOrThrowArgs>(args: SelectSubset<T, SessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Session that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindFirstArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SessionFindFirstArgs>(args?: SelectSubset<T, SessionFindFirstArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Session that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindFirstOrThrowArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SessionFindFirstOrThrowArgs>(args?: SelectSubset<T, SessionFindFirstOrThrowArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Sessions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Sessions
     * const sessions = await prisma.session.findMany()
     * 
     * // Get first 10 Sessions
     * const sessions = await prisma.session.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sessionWithIdOnly = await prisma.session.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SessionFindManyArgs>(args?: SelectSubset<T, SessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Session.
     * @param {SessionCreateArgs} args - Arguments to create a Session.
     * @example
     * // Create one Session
     * const Session = await prisma.session.create({
     *   data: {
     *     // ... data to create a Session
     *   }
     * })
     * 
     */
    create<T extends SessionCreateArgs>(args: SelectSubset<T, SessionCreateArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Sessions.
     * @param {SessionCreateManyArgs} args - Arguments to create many Sessions.
     * @example
     * // Create many Sessions
     * const session = await prisma.session.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SessionCreateManyArgs>(args?: SelectSubset<T, SessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Sessions and returns the data saved in the database.
     * @param {SessionCreateManyAndReturnArgs} args - Arguments to create many Sessions.
     * @example
     * // Create many Sessions
     * const session = await prisma.session.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Sessions and only return the `id`
     * const sessionWithIdOnly = await prisma.session.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SessionCreateManyAndReturnArgs>(args?: SelectSubset<T, SessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Session.
     * @param {SessionDeleteArgs} args - Arguments to delete one Session.
     * @example
     * // Delete one Session
     * const Session = await prisma.session.delete({
     *   where: {
     *     // ... filter to delete one Session
     *   }
     * })
     * 
     */
    delete<T extends SessionDeleteArgs>(args: SelectSubset<T, SessionDeleteArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Session.
     * @param {SessionUpdateArgs} args - Arguments to update one Session.
     * @example
     * // Update one Session
     * const session = await prisma.session.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SessionUpdateArgs>(args: SelectSubset<T, SessionUpdateArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Sessions.
     * @param {SessionDeleteManyArgs} args - Arguments to filter Sessions to delete.
     * @example
     * // Delete a few Sessions
     * const { count } = await prisma.session.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SessionDeleteManyArgs>(args?: SelectSubset<T, SessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Sessions
     * const session = await prisma.session.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SessionUpdateManyArgs>(args: SelectSubset<T, SessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sessions and returns the data updated in the database.
     * @param {SessionUpdateManyAndReturnArgs} args - Arguments to update many Sessions.
     * @example
     * // Update many Sessions
     * const session = await prisma.session.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Sessions and only return the `id`
     * const sessionWithIdOnly = await prisma.session.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SessionUpdateManyAndReturnArgs>(args: SelectSubset<T, SessionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Session.
     * @param {SessionUpsertArgs} args - Arguments to update or create a Session.
     * @example
     * // Update or create a Session
     * const session = await prisma.session.upsert({
     *   create: {
     *     // ... data to create a Session
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Session we want to update
     *   }
     * })
     */
    upsert<T extends SessionUpsertArgs>(args: SelectSubset<T, SessionUpsertArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Sessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionCountArgs} args - Arguments to filter Sessions to count.
     * @example
     * // Count the number of Sessions
     * const count = await prisma.session.count({
     *   where: {
     *     // ... the filter for the Sessions we want to count
     *   }
     * })
    **/
    count<T extends SessionCountArgs>(
      args?: Subset<T, SessionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SessionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Session.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SessionAggregateArgs>(args: Subset<T, SessionAggregateArgs>): Prisma.PrismaPromise<GetSessionAggregateType<T>>

    /**
     * Group by Session.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SessionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SessionGroupByArgs['orderBy'] }
        : { orderBy?: SessionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Session model
   */
  readonly fields: SessionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Session.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SessionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Session model
   */
  interface SessionFieldRefs {
    readonly id: FieldRef<"Session", 'String'>
    readonly user_id: FieldRef<"Session", 'String'>
    readonly started_at: FieldRef<"Session", 'DateTime'>
    readonly ended_at: FieldRef<"Session", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Session findUnique
   */
  export type SessionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session findUniqueOrThrow
   */
  export type SessionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session findFirst
   */
  export type SessionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sessions.
     */
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session findFirstOrThrow
   */
  export type SessionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sessions.
     */
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session findMany
   */
  export type SessionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Filter, which Sessions to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sessions.
     */
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session create
   */
  export type SessionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data needed to create a Session.
     */
    data: XOR<SessionCreateInput, SessionUncheckedCreateInput>
  }

  /**
   * Session createMany
   */
  export type SessionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Sessions.
     */
    data: SessionCreateManyInput | SessionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Session createManyAndReturn
   */
  export type SessionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data used to create many Sessions.
     */
    data: SessionCreateManyInput | SessionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Session update
   */
  export type SessionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data needed to update a Session.
     */
    data: XOR<SessionUpdateInput, SessionUncheckedUpdateInput>
    /**
     * Choose, which Session to update.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session updateMany
   */
  export type SessionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Sessions.
     */
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyInput>
    /**
     * Filter which Sessions to update
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to update.
     */
    limit?: number
  }

  /**
   * Session updateManyAndReturn
   */
  export type SessionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data used to update Sessions.
     */
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyInput>
    /**
     * Filter which Sessions to update
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to update.
     */
    limit?: number
  }

  /**
   * Session upsert
   */
  export type SessionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The filter to search for the Session to update in case it exists.
     */
    where: SessionWhereUniqueInput
    /**
     * In case the Session found by the `where` argument doesn't exist, create a new Session with this data.
     */
    create: XOR<SessionCreateInput, SessionUncheckedCreateInput>
    /**
     * In case the Session was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SessionUpdateInput, SessionUncheckedUpdateInput>
  }

  /**
   * Session delete
   */
  export type SessionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Filter which Session to delete.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session deleteMany
   */
  export type SessionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Sessions to delete
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to delete.
     */
    limit?: number
  }

  /**
   * Session without action
   */
  export type SessionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const DocumentScalarFieldEnum: {
    id: 'id',
    source: 'source',
    title: 'title',
    content_hash: 'content_hash',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type DocumentScalarFieldEnum = (typeof DocumentScalarFieldEnum)[keyof typeof DocumentScalarFieldEnum]


  export const DocumentChunkScalarFieldEnum: {
    id: 'id',
    document_id: 'document_id',
    chunk_index: 'chunk_index',
    content: 'content',
    token_count: 'token_count',
    embedding_id: 'embedding_id',
    metadata: 'metadata',
    created_at: 'created_at'
  };

  export type DocumentChunkScalarFieldEnum = (typeof DocumentChunkScalarFieldEnum)[keyof typeof DocumentChunkScalarFieldEnum]


  export const EmbeddingMetadataScalarFieldEnum: {
    id: 'id',
    chunk_id: 'chunk_id',
    vector_db_id: 'vector_db_id',
    model: 'model',
    created_at: 'created_at'
  };

  export type EmbeddingMetadataScalarFieldEnum = (typeof EmbeddingMetadataScalarFieldEnum)[keyof typeof EmbeddingMetadataScalarFieldEnum]


  export const RagQueryScalarFieldEnum: {
    id: 'id',
    user_id: 'user_id',
    query: 'query',
    query_hash: 'query_hash',
    embedding_cached: 'embedding_cached',
    created_at: 'created_at'
  };

  export type RagQueryScalarFieldEnum = (typeof RagQueryScalarFieldEnum)[keyof typeof RagQueryScalarFieldEnum]


  export const RagResultScalarFieldEnum: {
    id: 'id',
    query_id: 'query_id',
    chunk_id: 'chunk_id',
    score: 'score',
    rerank_score: 'rerank_score'
  };

  export type RagResultScalarFieldEnum = (typeof RagResultScalarFieldEnum)[keyof typeof RagResultScalarFieldEnum]


  export const AgentRunScalarFieldEnum: {
    id: 'id',
    user_id: 'user_id',
    status: 'status',
    plan: 'plan',
    result: 'result',
    created_at: 'created_at'
  };

  export type AgentRunScalarFieldEnum = (typeof AgentRunScalarFieldEnum)[keyof typeof AgentRunScalarFieldEnum]


  export const AgentStepScalarFieldEnum: {
    id: 'id',
    run_id: 'run_id',
    step_type: 'step_type',
    input: 'input',
    output: 'output',
    latency_ms: 'latency_ms',
    created_at: 'created_at'
  };

  export type AgentStepScalarFieldEnum = (typeof AgentStepScalarFieldEnum)[keyof typeof AgentStepScalarFieldEnum]


  export const SessionScalarFieldEnum: {
    id: 'id',
    user_id: 'user_id',
    started_at: 'started_at',
    ended_at: 'ended_at'
  };

  export type SessionScalarFieldEnum = (typeof SessionScalarFieldEnum)[keyof typeof SessionScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type DocumentWhereInput = {
    AND?: DocumentWhereInput | DocumentWhereInput[]
    OR?: DocumentWhereInput[]
    NOT?: DocumentWhereInput | DocumentWhereInput[]
    id?: UuidFilter<"Document"> | string
    source?: StringFilter<"Document"> | string
    title?: StringFilter<"Document"> | string
    content_hash?: StringFilter<"Document"> | string
    created_at?: DateTimeFilter<"Document"> | Date | string
    updated_at?: DateTimeFilter<"Document"> | Date | string
    chunks?: DocumentChunkListRelationFilter
  }

  export type DocumentOrderByWithRelationInput = {
    id?: SortOrder
    source?: SortOrder
    title?: SortOrder
    content_hash?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    chunks?: DocumentChunkOrderByRelationAggregateInput
  }

  export type DocumentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    content_hash?: string
    AND?: DocumentWhereInput | DocumentWhereInput[]
    OR?: DocumentWhereInput[]
    NOT?: DocumentWhereInput | DocumentWhereInput[]
    source?: StringFilter<"Document"> | string
    title?: StringFilter<"Document"> | string
    created_at?: DateTimeFilter<"Document"> | Date | string
    updated_at?: DateTimeFilter<"Document"> | Date | string
    chunks?: DocumentChunkListRelationFilter
  }, "id" | "content_hash">

  export type DocumentOrderByWithAggregationInput = {
    id?: SortOrder
    source?: SortOrder
    title?: SortOrder
    content_hash?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: DocumentCountOrderByAggregateInput
    _max?: DocumentMaxOrderByAggregateInput
    _min?: DocumentMinOrderByAggregateInput
  }

  export type DocumentScalarWhereWithAggregatesInput = {
    AND?: DocumentScalarWhereWithAggregatesInput | DocumentScalarWhereWithAggregatesInput[]
    OR?: DocumentScalarWhereWithAggregatesInput[]
    NOT?: DocumentScalarWhereWithAggregatesInput | DocumentScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Document"> | string
    source?: StringWithAggregatesFilter<"Document"> | string
    title?: StringWithAggregatesFilter<"Document"> | string
    content_hash?: StringWithAggregatesFilter<"Document"> | string
    created_at?: DateTimeWithAggregatesFilter<"Document"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"Document"> | Date | string
  }

  export type DocumentChunkWhereInput = {
    AND?: DocumentChunkWhereInput | DocumentChunkWhereInput[]
    OR?: DocumentChunkWhereInput[]
    NOT?: DocumentChunkWhereInput | DocumentChunkWhereInput[]
    id?: UuidFilter<"DocumentChunk"> | string
    document_id?: UuidFilter<"DocumentChunk"> | string
    chunk_index?: IntFilter<"DocumentChunk"> | number
    content?: StringFilter<"DocumentChunk"> | string
    token_count?: IntFilter<"DocumentChunk"> | number
    embedding_id?: StringNullableFilter<"DocumentChunk"> | string | null
    metadata?: JsonNullableFilter<"DocumentChunk">
    created_at?: DateTimeFilter<"DocumentChunk"> | Date | string
    document?: XOR<DocumentScalarRelationFilter, DocumentWhereInput>
    embedding_metadata?: XOR<EmbeddingMetadataNullableScalarRelationFilter, EmbeddingMetadataWhereInput> | null
    rag_results?: RagResultListRelationFilter
  }

  export type DocumentChunkOrderByWithRelationInput = {
    id?: SortOrder
    document_id?: SortOrder
    chunk_index?: SortOrder
    content?: SortOrder
    token_count?: SortOrder
    embedding_id?: SortOrderInput | SortOrder
    metadata?: SortOrderInput | SortOrder
    created_at?: SortOrder
    document?: DocumentOrderByWithRelationInput
    embedding_metadata?: EmbeddingMetadataOrderByWithRelationInput
    rag_results?: RagResultOrderByRelationAggregateInput
  }

  export type DocumentChunkWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    document_id_chunk_index?: DocumentChunkDocument_idChunk_indexCompoundUniqueInput
    AND?: DocumentChunkWhereInput | DocumentChunkWhereInput[]
    OR?: DocumentChunkWhereInput[]
    NOT?: DocumentChunkWhereInput | DocumentChunkWhereInput[]
    document_id?: UuidFilter<"DocumentChunk"> | string
    chunk_index?: IntFilter<"DocumentChunk"> | number
    content?: StringFilter<"DocumentChunk"> | string
    token_count?: IntFilter<"DocumentChunk"> | number
    embedding_id?: StringNullableFilter<"DocumentChunk"> | string | null
    metadata?: JsonNullableFilter<"DocumentChunk">
    created_at?: DateTimeFilter<"DocumentChunk"> | Date | string
    document?: XOR<DocumentScalarRelationFilter, DocumentWhereInput>
    embedding_metadata?: XOR<EmbeddingMetadataNullableScalarRelationFilter, EmbeddingMetadataWhereInput> | null
    rag_results?: RagResultListRelationFilter
  }, "id" | "document_id_chunk_index">

  export type DocumentChunkOrderByWithAggregationInput = {
    id?: SortOrder
    document_id?: SortOrder
    chunk_index?: SortOrder
    content?: SortOrder
    token_count?: SortOrder
    embedding_id?: SortOrderInput | SortOrder
    metadata?: SortOrderInput | SortOrder
    created_at?: SortOrder
    _count?: DocumentChunkCountOrderByAggregateInput
    _avg?: DocumentChunkAvgOrderByAggregateInput
    _max?: DocumentChunkMaxOrderByAggregateInput
    _min?: DocumentChunkMinOrderByAggregateInput
    _sum?: DocumentChunkSumOrderByAggregateInput
  }

  export type DocumentChunkScalarWhereWithAggregatesInput = {
    AND?: DocumentChunkScalarWhereWithAggregatesInput | DocumentChunkScalarWhereWithAggregatesInput[]
    OR?: DocumentChunkScalarWhereWithAggregatesInput[]
    NOT?: DocumentChunkScalarWhereWithAggregatesInput | DocumentChunkScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"DocumentChunk"> | string
    document_id?: UuidWithAggregatesFilter<"DocumentChunk"> | string
    chunk_index?: IntWithAggregatesFilter<"DocumentChunk"> | number
    content?: StringWithAggregatesFilter<"DocumentChunk"> | string
    token_count?: IntWithAggregatesFilter<"DocumentChunk"> | number
    embedding_id?: StringNullableWithAggregatesFilter<"DocumentChunk"> | string | null
    metadata?: JsonNullableWithAggregatesFilter<"DocumentChunk">
    created_at?: DateTimeWithAggregatesFilter<"DocumentChunk"> | Date | string
  }

  export type EmbeddingMetadataWhereInput = {
    AND?: EmbeddingMetadataWhereInput | EmbeddingMetadataWhereInput[]
    OR?: EmbeddingMetadataWhereInput[]
    NOT?: EmbeddingMetadataWhereInput | EmbeddingMetadataWhereInput[]
    id?: UuidFilter<"EmbeddingMetadata"> | string
    chunk_id?: UuidFilter<"EmbeddingMetadata"> | string
    vector_db_id?: StringFilter<"EmbeddingMetadata"> | string
    model?: StringFilter<"EmbeddingMetadata"> | string
    created_at?: DateTimeFilter<"EmbeddingMetadata"> | Date | string
    chunk?: XOR<DocumentChunkScalarRelationFilter, DocumentChunkWhereInput>
  }

  export type EmbeddingMetadataOrderByWithRelationInput = {
    id?: SortOrder
    chunk_id?: SortOrder
    vector_db_id?: SortOrder
    model?: SortOrder
    created_at?: SortOrder
    chunk?: DocumentChunkOrderByWithRelationInput
  }

  export type EmbeddingMetadataWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    chunk_id?: string
    AND?: EmbeddingMetadataWhereInput | EmbeddingMetadataWhereInput[]
    OR?: EmbeddingMetadataWhereInput[]
    NOT?: EmbeddingMetadataWhereInput | EmbeddingMetadataWhereInput[]
    vector_db_id?: StringFilter<"EmbeddingMetadata"> | string
    model?: StringFilter<"EmbeddingMetadata"> | string
    created_at?: DateTimeFilter<"EmbeddingMetadata"> | Date | string
    chunk?: XOR<DocumentChunkScalarRelationFilter, DocumentChunkWhereInput>
  }, "id" | "chunk_id">

  export type EmbeddingMetadataOrderByWithAggregationInput = {
    id?: SortOrder
    chunk_id?: SortOrder
    vector_db_id?: SortOrder
    model?: SortOrder
    created_at?: SortOrder
    _count?: EmbeddingMetadataCountOrderByAggregateInput
    _max?: EmbeddingMetadataMaxOrderByAggregateInput
    _min?: EmbeddingMetadataMinOrderByAggregateInput
  }

  export type EmbeddingMetadataScalarWhereWithAggregatesInput = {
    AND?: EmbeddingMetadataScalarWhereWithAggregatesInput | EmbeddingMetadataScalarWhereWithAggregatesInput[]
    OR?: EmbeddingMetadataScalarWhereWithAggregatesInput[]
    NOT?: EmbeddingMetadataScalarWhereWithAggregatesInput | EmbeddingMetadataScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"EmbeddingMetadata"> | string
    chunk_id?: UuidWithAggregatesFilter<"EmbeddingMetadata"> | string
    vector_db_id?: StringWithAggregatesFilter<"EmbeddingMetadata"> | string
    model?: StringWithAggregatesFilter<"EmbeddingMetadata"> | string
    created_at?: DateTimeWithAggregatesFilter<"EmbeddingMetadata"> | Date | string
  }

  export type RagQueryWhereInput = {
    AND?: RagQueryWhereInput | RagQueryWhereInput[]
    OR?: RagQueryWhereInput[]
    NOT?: RagQueryWhereInput | RagQueryWhereInput[]
    id?: UuidFilter<"RagQuery"> | string
    user_id?: UuidFilter<"RagQuery"> | string
    query?: StringFilter<"RagQuery"> | string
    query_hash?: StringFilter<"RagQuery"> | string
    embedding_cached?: BoolFilter<"RagQuery"> | boolean
    created_at?: DateTimeFilter<"RagQuery"> | Date | string
    results?: RagResultListRelationFilter
  }

  export type RagQueryOrderByWithRelationInput = {
    id?: SortOrder
    user_id?: SortOrder
    query?: SortOrder
    query_hash?: SortOrder
    embedding_cached?: SortOrder
    created_at?: SortOrder
    results?: RagResultOrderByRelationAggregateInput
  }

  export type RagQueryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: RagQueryWhereInput | RagQueryWhereInput[]
    OR?: RagQueryWhereInput[]
    NOT?: RagQueryWhereInput | RagQueryWhereInput[]
    user_id?: UuidFilter<"RagQuery"> | string
    query?: StringFilter<"RagQuery"> | string
    query_hash?: StringFilter<"RagQuery"> | string
    embedding_cached?: BoolFilter<"RagQuery"> | boolean
    created_at?: DateTimeFilter<"RagQuery"> | Date | string
    results?: RagResultListRelationFilter
  }, "id">

  export type RagQueryOrderByWithAggregationInput = {
    id?: SortOrder
    user_id?: SortOrder
    query?: SortOrder
    query_hash?: SortOrder
    embedding_cached?: SortOrder
    created_at?: SortOrder
    _count?: RagQueryCountOrderByAggregateInput
    _max?: RagQueryMaxOrderByAggregateInput
    _min?: RagQueryMinOrderByAggregateInput
  }

  export type RagQueryScalarWhereWithAggregatesInput = {
    AND?: RagQueryScalarWhereWithAggregatesInput | RagQueryScalarWhereWithAggregatesInput[]
    OR?: RagQueryScalarWhereWithAggregatesInput[]
    NOT?: RagQueryScalarWhereWithAggregatesInput | RagQueryScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"RagQuery"> | string
    user_id?: UuidWithAggregatesFilter<"RagQuery"> | string
    query?: StringWithAggregatesFilter<"RagQuery"> | string
    query_hash?: StringWithAggregatesFilter<"RagQuery"> | string
    embedding_cached?: BoolWithAggregatesFilter<"RagQuery"> | boolean
    created_at?: DateTimeWithAggregatesFilter<"RagQuery"> | Date | string
  }

  export type RagResultWhereInput = {
    AND?: RagResultWhereInput | RagResultWhereInput[]
    OR?: RagResultWhereInput[]
    NOT?: RagResultWhereInput | RagResultWhereInput[]
    id?: UuidFilter<"RagResult"> | string
    query_id?: UuidFilter<"RagResult"> | string
    chunk_id?: UuidFilter<"RagResult"> | string
    score?: FloatFilter<"RagResult"> | number
    rerank_score?: FloatNullableFilter<"RagResult"> | number | null
    query?: XOR<RagQueryScalarRelationFilter, RagQueryWhereInput>
    chunk?: XOR<DocumentChunkScalarRelationFilter, DocumentChunkWhereInput>
  }

  export type RagResultOrderByWithRelationInput = {
    id?: SortOrder
    query_id?: SortOrder
    chunk_id?: SortOrder
    score?: SortOrder
    rerank_score?: SortOrderInput | SortOrder
    query?: RagQueryOrderByWithRelationInput
    chunk?: DocumentChunkOrderByWithRelationInput
  }

  export type RagResultWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: RagResultWhereInput | RagResultWhereInput[]
    OR?: RagResultWhereInput[]
    NOT?: RagResultWhereInput | RagResultWhereInput[]
    query_id?: UuidFilter<"RagResult"> | string
    chunk_id?: UuidFilter<"RagResult"> | string
    score?: FloatFilter<"RagResult"> | number
    rerank_score?: FloatNullableFilter<"RagResult"> | number | null
    query?: XOR<RagQueryScalarRelationFilter, RagQueryWhereInput>
    chunk?: XOR<DocumentChunkScalarRelationFilter, DocumentChunkWhereInput>
  }, "id">

  export type RagResultOrderByWithAggregationInput = {
    id?: SortOrder
    query_id?: SortOrder
    chunk_id?: SortOrder
    score?: SortOrder
    rerank_score?: SortOrderInput | SortOrder
    _count?: RagResultCountOrderByAggregateInput
    _avg?: RagResultAvgOrderByAggregateInput
    _max?: RagResultMaxOrderByAggregateInput
    _min?: RagResultMinOrderByAggregateInput
    _sum?: RagResultSumOrderByAggregateInput
  }

  export type RagResultScalarWhereWithAggregatesInput = {
    AND?: RagResultScalarWhereWithAggregatesInput | RagResultScalarWhereWithAggregatesInput[]
    OR?: RagResultScalarWhereWithAggregatesInput[]
    NOT?: RagResultScalarWhereWithAggregatesInput | RagResultScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"RagResult"> | string
    query_id?: UuidWithAggregatesFilter<"RagResult"> | string
    chunk_id?: UuidWithAggregatesFilter<"RagResult"> | string
    score?: FloatWithAggregatesFilter<"RagResult"> | number
    rerank_score?: FloatNullableWithAggregatesFilter<"RagResult"> | number | null
  }

  export type AgentRunWhereInput = {
    AND?: AgentRunWhereInput | AgentRunWhereInput[]
    OR?: AgentRunWhereInput[]
    NOT?: AgentRunWhereInput | AgentRunWhereInput[]
    id?: UuidFilter<"AgentRun"> | string
    user_id?: UuidFilter<"AgentRun"> | string
    status?: StringFilter<"AgentRun"> | string
    plan?: JsonNullableFilter<"AgentRun">
    result?: JsonNullableFilter<"AgentRun">
    created_at?: DateTimeFilter<"AgentRun"> | Date | string
    steps?: AgentStepListRelationFilter
  }

  export type AgentRunOrderByWithRelationInput = {
    id?: SortOrder
    user_id?: SortOrder
    status?: SortOrder
    plan?: SortOrderInput | SortOrder
    result?: SortOrderInput | SortOrder
    created_at?: SortOrder
    steps?: AgentStepOrderByRelationAggregateInput
  }

  export type AgentRunWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AgentRunWhereInput | AgentRunWhereInput[]
    OR?: AgentRunWhereInput[]
    NOT?: AgentRunWhereInput | AgentRunWhereInput[]
    user_id?: UuidFilter<"AgentRun"> | string
    status?: StringFilter<"AgentRun"> | string
    plan?: JsonNullableFilter<"AgentRun">
    result?: JsonNullableFilter<"AgentRun">
    created_at?: DateTimeFilter<"AgentRun"> | Date | string
    steps?: AgentStepListRelationFilter
  }, "id">

  export type AgentRunOrderByWithAggregationInput = {
    id?: SortOrder
    user_id?: SortOrder
    status?: SortOrder
    plan?: SortOrderInput | SortOrder
    result?: SortOrderInput | SortOrder
    created_at?: SortOrder
    _count?: AgentRunCountOrderByAggregateInput
    _max?: AgentRunMaxOrderByAggregateInput
    _min?: AgentRunMinOrderByAggregateInput
  }

  export type AgentRunScalarWhereWithAggregatesInput = {
    AND?: AgentRunScalarWhereWithAggregatesInput | AgentRunScalarWhereWithAggregatesInput[]
    OR?: AgentRunScalarWhereWithAggregatesInput[]
    NOT?: AgentRunScalarWhereWithAggregatesInput | AgentRunScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"AgentRun"> | string
    user_id?: UuidWithAggregatesFilter<"AgentRun"> | string
    status?: StringWithAggregatesFilter<"AgentRun"> | string
    plan?: JsonNullableWithAggregatesFilter<"AgentRun">
    result?: JsonNullableWithAggregatesFilter<"AgentRun">
    created_at?: DateTimeWithAggregatesFilter<"AgentRun"> | Date | string
  }

  export type AgentStepWhereInput = {
    AND?: AgentStepWhereInput | AgentStepWhereInput[]
    OR?: AgentStepWhereInput[]
    NOT?: AgentStepWhereInput | AgentStepWhereInput[]
    id?: UuidFilter<"AgentStep"> | string
    run_id?: UuidFilter<"AgentStep"> | string
    step_type?: StringFilter<"AgentStep"> | string
    input?: JsonNullableFilter<"AgentStep">
    output?: JsonNullableFilter<"AgentStep">
    latency_ms?: IntFilter<"AgentStep"> | number
    created_at?: DateTimeFilter<"AgentStep"> | Date | string
    run?: XOR<AgentRunScalarRelationFilter, AgentRunWhereInput>
  }

  export type AgentStepOrderByWithRelationInput = {
    id?: SortOrder
    run_id?: SortOrder
    step_type?: SortOrder
    input?: SortOrderInput | SortOrder
    output?: SortOrderInput | SortOrder
    latency_ms?: SortOrder
    created_at?: SortOrder
    run?: AgentRunOrderByWithRelationInput
  }

  export type AgentStepWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AgentStepWhereInput | AgentStepWhereInput[]
    OR?: AgentStepWhereInput[]
    NOT?: AgentStepWhereInput | AgentStepWhereInput[]
    run_id?: UuidFilter<"AgentStep"> | string
    step_type?: StringFilter<"AgentStep"> | string
    input?: JsonNullableFilter<"AgentStep">
    output?: JsonNullableFilter<"AgentStep">
    latency_ms?: IntFilter<"AgentStep"> | number
    created_at?: DateTimeFilter<"AgentStep"> | Date | string
    run?: XOR<AgentRunScalarRelationFilter, AgentRunWhereInput>
  }, "id">

  export type AgentStepOrderByWithAggregationInput = {
    id?: SortOrder
    run_id?: SortOrder
    step_type?: SortOrder
    input?: SortOrderInput | SortOrder
    output?: SortOrderInput | SortOrder
    latency_ms?: SortOrder
    created_at?: SortOrder
    _count?: AgentStepCountOrderByAggregateInput
    _avg?: AgentStepAvgOrderByAggregateInput
    _max?: AgentStepMaxOrderByAggregateInput
    _min?: AgentStepMinOrderByAggregateInput
    _sum?: AgentStepSumOrderByAggregateInput
  }

  export type AgentStepScalarWhereWithAggregatesInput = {
    AND?: AgentStepScalarWhereWithAggregatesInput | AgentStepScalarWhereWithAggregatesInput[]
    OR?: AgentStepScalarWhereWithAggregatesInput[]
    NOT?: AgentStepScalarWhereWithAggregatesInput | AgentStepScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"AgentStep"> | string
    run_id?: UuidWithAggregatesFilter<"AgentStep"> | string
    step_type?: StringWithAggregatesFilter<"AgentStep"> | string
    input?: JsonNullableWithAggregatesFilter<"AgentStep">
    output?: JsonNullableWithAggregatesFilter<"AgentStep">
    latency_ms?: IntWithAggregatesFilter<"AgentStep"> | number
    created_at?: DateTimeWithAggregatesFilter<"AgentStep"> | Date | string
  }

  export type SessionWhereInput = {
    AND?: SessionWhereInput | SessionWhereInput[]
    OR?: SessionWhereInput[]
    NOT?: SessionWhereInput | SessionWhereInput[]
    id?: UuidFilter<"Session"> | string
    user_id?: UuidFilter<"Session"> | string
    started_at?: DateTimeFilter<"Session"> | Date | string
    ended_at?: DateTimeNullableFilter<"Session"> | Date | string | null
  }

  export type SessionOrderByWithRelationInput = {
    id?: SortOrder
    user_id?: SortOrder
    started_at?: SortOrder
    ended_at?: SortOrderInput | SortOrder
  }

  export type SessionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SessionWhereInput | SessionWhereInput[]
    OR?: SessionWhereInput[]
    NOT?: SessionWhereInput | SessionWhereInput[]
    user_id?: UuidFilter<"Session"> | string
    started_at?: DateTimeFilter<"Session"> | Date | string
    ended_at?: DateTimeNullableFilter<"Session"> | Date | string | null
  }, "id">

  export type SessionOrderByWithAggregationInput = {
    id?: SortOrder
    user_id?: SortOrder
    started_at?: SortOrder
    ended_at?: SortOrderInput | SortOrder
    _count?: SessionCountOrderByAggregateInput
    _max?: SessionMaxOrderByAggregateInput
    _min?: SessionMinOrderByAggregateInput
  }

  export type SessionScalarWhereWithAggregatesInput = {
    AND?: SessionScalarWhereWithAggregatesInput | SessionScalarWhereWithAggregatesInput[]
    OR?: SessionScalarWhereWithAggregatesInput[]
    NOT?: SessionScalarWhereWithAggregatesInput | SessionScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Session"> | string
    user_id?: UuidWithAggregatesFilter<"Session"> | string
    started_at?: DateTimeWithAggregatesFilter<"Session"> | Date | string
    ended_at?: DateTimeNullableWithAggregatesFilter<"Session"> | Date | string | null
  }

  export type DocumentCreateInput = {
    id?: string
    source: string
    title: string
    content_hash: string
    created_at?: Date | string
    updated_at?: Date | string
    chunks?: DocumentChunkCreateNestedManyWithoutDocumentInput
  }

  export type DocumentUncheckedCreateInput = {
    id?: string
    source: string
    title: string
    content_hash: string
    created_at?: Date | string
    updated_at?: Date | string
    chunks?: DocumentChunkUncheckedCreateNestedManyWithoutDocumentInput
  }

  export type DocumentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    content_hash?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    chunks?: DocumentChunkUpdateManyWithoutDocumentNestedInput
  }

  export type DocumentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    content_hash?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    chunks?: DocumentChunkUncheckedUpdateManyWithoutDocumentNestedInput
  }

  export type DocumentCreateManyInput = {
    id?: string
    source: string
    title: string
    content_hash: string
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type DocumentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    content_hash?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DocumentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    content_hash?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DocumentChunkCreateInput = {
    id?: string
    chunk_index: number
    content: string
    token_count: number
    embedding_id?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    created_at?: Date | string
    document: DocumentCreateNestedOneWithoutChunksInput
    embedding_metadata?: EmbeddingMetadataCreateNestedOneWithoutChunkInput
    rag_results?: RagResultCreateNestedManyWithoutChunkInput
  }

  export type DocumentChunkUncheckedCreateInput = {
    id?: string
    document_id: string
    chunk_index: number
    content: string
    token_count: number
    embedding_id?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    created_at?: Date | string
    embedding_metadata?: EmbeddingMetadataUncheckedCreateNestedOneWithoutChunkInput
    rag_results?: RagResultUncheckedCreateNestedManyWithoutChunkInput
  }

  export type DocumentChunkUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    chunk_index?: IntFieldUpdateOperationsInput | number
    content?: StringFieldUpdateOperationsInput | string
    token_count?: IntFieldUpdateOperationsInput | number
    embedding_id?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    document?: DocumentUpdateOneRequiredWithoutChunksNestedInput
    embedding_metadata?: EmbeddingMetadataUpdateOneWithoutChunkNestedInput
    rag_results?: RagResultUpdateManyWithoutChunkNestedInput
  }

  export type DocumentChunkUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    document_id?: StringFieldUpdateOperationsInput | string
    chunk_index?: IntFieldUpdateOperationsInput | number
    content?: StringFieldUpdateOperationsInput | string
    token_count?: IntFieldUpdateOperationsInput | number
    embedding_id?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    embedding_metadata?: EmbeddingMetadataUncheckedUpdateOneWithoutChunkNestedInput
    rag_results?: RagResultUncheckedUpdateManyWithoutChunkNestedInput
  }

  export type DocumentChunkCreateManyInput = {
    id?: string
    document_id: string
    chunk_index: number
    content: string
    token_count: number
    embedding_id?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    created_at?: Date | string
  }

  export type DocumentChunkUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    chunk_index?: IntFieldUpdateOperationsInput | number
    content?: StringFieldUpdateOperationsInput | string
    token_count?: IntFieldUpdateOperationsInput | number
    embedding_id?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DocumentChunkUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    document_id?: StringFieldUpdateOperationsInput | string
    chunk_index?: IntFieldUpdateOperationsInput | number
    content?: StringFieldUpdateOperationsInput | string
    token_count?: IntFieldUpdateOperationsInput | number
    embedding_id?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmbeddingMetadataCreateInput = {
    id?: string
    vector_db_id: string
    model: string
    created_at?: Date | string
    chunk: DocumentChunkCreateNestedOneWithoutEmbedding_metadataInput
  }

  export type EmbeddingMetadataUncheckedCreateInput = {
    id?: string
    chunk_id: string
    vector_db_id: string
    model: string
    created_at?: Date | string
  }

  export type EmbeddingMetadataUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    vector_db_id?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    chunk?: DocumentChunkUpdateOneRequiredWithoutEmbedding_metadataNestedInput
  }

  export type EmbeddingMetadataUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    chunk_id?: StringFieldUpdateOperationsInput | string
    vector_db_id?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmbeddingMetadataCreateManyInput = {
    id?: string
    chunk_id: string
    vector_db_id: string
    model: string
    created_at?: Date | string
  }

  export type EmbeddingMetadataUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    vector_db_id?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmbeddingMetadataUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    chunk_id?: StringFieldUpdateOperationsInput | string
    vector_db_id?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RagQueryCreateInput = {
    id?: string
    user_id: string
    query: string
    query_hash: string
    embedding_cached?: boolean
    created_at?: Date | string
    results?: RagResultCreateNestedManyWithoutQueryInput
  }

  export type RagQueryUncheckedCreateInput = {
    id?: string
    user_id: string
    query: string
    query_hash: string
    embedding_cached?: boolean
    created_at?: Date | string
    results?: RagResultUncheckedCreateNestedManyWithoutQueryInput
  }

  export type RagQueryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    query?: StringFieldUpdateOperationsInput | string
    query_hash?: StringFieldUpdateOperationsInput | string
    embedding_cached?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    results?: RagResultUpdateManyWithoutQueryNestedInput
  }

  export type RagQueryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    query?: StringFieldUpdateOperationsInput | string
    query_hash?: StringFieldUpdateOperationsInput | string
    embedding_cached?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    results?: RagResultUncheckedUpdateManyWithoutQueryNestedInput
  }

  export type RagQueryCreateManyInput = {
    id?: string
    user_id: string
    query: string
    query_hash: string
    embedding_cached?: boolean
    created_at?: Date | string
  }

  export type RagQueryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    query?: StringFieldUpdateOperationsInput | string
    query_hash?: StringFieldUpdateOperationsInput | string
    embedding_cached?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RagQueryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    query?: StringFieldUpdateOperationsInput | string
    query_hash?: StringFieldUpdateOperationsInput | string
    embedding_cached?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RagResultCreateInput = {
    id?: string
    score: number
    rerank_score?: number | null
    query: RagQueryCreateNestedOneWithoutResultsInput
    chunk: DocumentChunkCreateNestedOneWithoutRag_resultsInput
  }

  export type RagResultUncheckedCreateInput = {
    id?: string
    query_id: string
    chunk_id: string
    score: number
    rerank_score?: number | null
  }

  export type RagResultUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    score?: FloatFieldUpdateOperationsInput | number
    rerank_score?: NullableFloatFieldUpdateOperationsInput | number | null
    query?: RagQueryUpdateOneRequiredWithoutResultsNestedInput
    chunk?: DocumentChunkUpdateOneRequiredWithoutRag_resultsNestedInput
  }

  export type RagResultUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    query_id?: StringFieldUpdateOperationsInput | string
    chunk_id?: StringFieldUpdateOperationsInput | string
    score?: FloatFieldUpdateOperationsInput | number
    rerank_score?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type RagResultCreateManyInput = {
    id?: string
    query_id: string
    chunk_id: string
    score: number
    rerank_score?: number | null
  }

  export type RagResultUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    score?: FloatFieldUpdateOperationsInput | number
    rerank_score?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type RagResultUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    query_id?: StringFieldUpdateOperationsInput | string
    chunk_id?: StringFieldUpdateOperationsInput | string
    score?: FloatFieldUpdateOperationsInput | number
    rerank_score?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type AgentRunCreateInput = {
    id?: string
    user_id: string
    status: string
    plan?: NullableJsonNullValueInput | InputJsonValue
    result?: NullableJsonNullValueInput | InputJsonValue
    created_at?: Date | string
    steps?: AgentStepCreateNestedManyWithoutRunInput
  }

  export type AgentRunUncheckedCreateInput = {
    id?: string
    user_id: string
    status: string
    plan?: NullableJsonNullValueInput | InputJsonValue
    result?: NullableJsonNullValueInput | InputJsonValue
    created_at?: Date | string
    steps?: AgentStepUncheckedCreateNestedManyWithoutRunInput
  }

  export type AgentRunUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    plan?: NullableJsonNullValueInput | InputJsonValue
    result?: NullableJsonNullValueInput | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    steps?: AgentStepUpdateManyWithoutRunNestedInput
  }

  export type AgentRunUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    plan?: NullableJsonNullValueInput | InputJsonValue
    result?: NullableJsonNullValueInput | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    steps?: AgentStepUncheckedUpdateManyWithoutRunNestedInput
  }

  export type AgentRunCreateManyInput = {
    id?: string
    user_id: string
    status: string
    plan?: NullableJsonNullValueInput | InputJsonValue
    result?: NullableJsonNullValueInput | InputJsonValue
    created_at?: Date | string
  }

  export type AgentRunUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    plan?: NullableJsonNullValueInput | InputJsonValue
    result?: NullableJsonNullValueInput | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AgentRunUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    plan?: NullableJsonNullValueInput | InputJsonValue
    result?: NullableJsonNullValueInput | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AgentStepCreateInput = {
    id?: string
    step_type: string
    input?: NullableJsonNullValueInput | InputJsonValue
    output?: NullableJsonNullValueInput | InputJsonValue
    latency_ms: number
    created_at?: Date | string
    run: AgentRunCreateNestedOneWithoutStepsInput
  }

  export type AgentStepUncheckedCreateInput = {
    id?: string
    run_id: string
    step_type: string
    input?: NullableJsonNullValueInput | InputJsonValue
    output?: NullableJsonNullValueInput | InputJsonValue
    latency_ms: number
    created_at?: Date | string
  }

  export type AgentStepUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    step_type?: StringFieldUpdateOperationsInput | string
    input?: NullableJsonNullValueInput | InputJsonValue
    output?: NullableJsonNullValueInput | InputJsonValue
    latency_ms?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    run?: AgentRunUpdateOneRequiredWithoutStepsNestedInput
  }

  export type AgentStepUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    run_id?: StringFieldUpdateOperationsInput | string
    step_type?: StringFieldUpdateOperationsInput | string
    input?: NullableJsonNullValueInput | InputJsonValue
    output?: NullableJsonNullValueInput | InputJsonValue
    latency_ms?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AgentStepCreateManyInput = {
    id?: string
    run_id: string
    step_type: string
    input?: NullableJsonNullValueInput | InputJsonValue
    output?: NullableJsonNullValueInput | InputJsonValue
    latency_ms: number
    created_at?: Date | string
  }

  export type AgentStepUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    step_type?: StringFieldUpdateOperationsInput | string
    input?: NullableJsonNullValueInput | InputJsonValue
    output?: NullableJsonNullValueInput | InputJsonValue
    latency_ms?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AgentStepUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    run_id?: StringFieldUpdateOperationsInput | string
    step_type?: StringFieldUpdateOperationsInput | string
    input?: NullableJsonNullValueInput | InputJsonValue
    output?: NullableJsonNullValueInput | InputJsonValue
    latency_ms?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionCreateInput = {
    id?: string
    user_id: string
    started_at?: Date | string
    ended_at?: Date | string | null
  }

  export type SessionUncheckedCreateInput = {
    id?: string
    user_id: string
    started_at?: Date | string
    ended_at?: Date | string | null
  }

  export type SessionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    started_at?: DateTimeFieldUpdateOperationsInput | Date | string
    ended_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type SessionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    started_at?: DateTimeFieldUpdateOperationsInput | Date | string
    ended_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type SessionCreateManyInput = {
    id?: string
    user_id: string
    started_at?: Date | string
    ended_at?: Date | string | null
  }

  export type SessionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    started_at?: DateTimeFieldUpdateOperationsInput | Date | string
    ended_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type SessionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    started_at?: DateTimeFieldUpdateOperationsInput | Date | string
    ended_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type DocumentChunkListRelationFilter = {
    every?: DocumentChunkWhereInput
    some?: DocumentChunkWhereInput
    none?: DocumentChunkWhereInput
  }

  export type DocumentChunkOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DocumentCountOrderByAggregateInput = {
    id?: SortOrder
    source?: SortOrder
    title?: SortOrder
    content_hash?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type DocumentMaxOrderByAggregateInput = {
    id?: SortOrder
    source?: SortOrder
    title?: SortOrder
    content_hash?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type DocumentMinOrderByAggregateInput = {
    id?: SortOrder
    source?: SortOrder
    title?: SortOrder
    content_hash?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type UuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type DocumentScalarRelationFilter = {
    is?: DocumentWhereInput
    isNot?: DocumentWhereInput
  }

  export type EmbeddingMetadataNullableScalarRelationFilter = {
    is?: EmbeddingMetadataWhereInput | null
    isNot?: EmbeddingMetadataWhereInput | null
  }

  export type RagResultListRelationFilter = {
    every?: RagResultWhereInput
    some?: RagResultWhereInput
    none?: RagResultWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type RagResultOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DocumentChunkDocument_idChunk_indexCompoundUniqueInput = {
    document_id: string
    chunk_index: number
  }

  export type DocumentChunkCountOrderByAggregateInput = {
    id?: SortOrder
    document_id?: SortOrder
    chunk_index?: SortOrder
    content?: SortOrder
    token_count?: SortOrder
    embedding_id?: SortOrder
    metadata?: SortOrder
    created_at?: SortOrder
  }

  export type DocumentChunkAvgOrderByAggregateInput = {
    chunk_index?: SortOrder
    token_count?: SortOrder
  }

  export type DocumentChunkMaxOrderByAggregateInput = {
    id?: SortOrder
    document_id?: SortOrder
    chunk_index?: SortOrder
    content?: SortOrder
    token_count?: SortOrder
    embedding_id?: SortOrder
    created_at?: SortOrder
  }

  export type DocumentChunkMinOrderByAggregateInput = {
    id?: SortOrder
    document_id?: SortOrder
    chunk_index?: SortOrder
    content?: SortOrder
    token_count?: SortOrder
    embedding_id?: SortOrder
    created_at?: SortOrder
  }

  export type DocumentChunkSumOrderByAggregateInput = {
    chunk_index?: SortOrder
    token_count?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type DocumentChunkScalarRelationFilter = {
    is?: DocumentChunkWhereInput
    isNot?: DocumentChunkWhereInput
  }

  export type EmbeddingMetadataCountOrderByAggregateInput = {
    id?: SortOrder
    chunk_id?: SortOrder
    vector_db_id?: SortOrder
    model?: SortOrder
    created_at?: SortOrder
  }

  export type EmbeddingMetadataMaxOrderByAggregateInput = {
    id?: SortOrder
    chunk_id?: SortOrder
    vector_db_id?: SortOrder
    model?: SortOrder
    created_at?: SortOrder
  }

  export type EmbeddingMetadataMinOrderByAggregateInput = {
    id?: SortOrder
    chunk_id?: SortOrder
    vector_db_id?: SortOrder
    model?: SortOrder
    created_at?: SortOrder
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type RagQueryCountOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    query?: SortOrder
    query_hash?: SortOrder
    embedding_cached?: SortOrder
    created_at?: SortOrder
  }

  export type RagQueryMaxOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    query?: SortOrder
    query_hash?: SortOrder
    embedding_cached?: SortOrder
    created_at?: SortOrder
  }

  export type RagQueryMinOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    query?: SortOrder
    query_hash?: SortOrder
    embedding_cached?: SortOrder
    created_at?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type RagQueryScalarRelationFilter = {
    is?: RagQueryWhereInput
    isNot?: RagQueryWhereInput
  }

  export type RagResultCountOrderByAggregateInput = {
    id?: SortOrder
    query_id?: SortOrder
    chunk_id?: SortOrder
    score?: SortOrder
    rerank_score?: SortOrder
  }

  export type RagResultAvgOrderByAggregateInput = {
    score?: SortOrder
    rerank_score?: SortOrder
  }

  export type RagResultMaxOrderByAggregateInput = {
    id?: SortOrder
    query_id?: SortOrder
    chunk_id?: SortOrder
    score?: SortOrder
    rerank_score?: SortOrder
  }

  export type RagResultMinOrderByAggregateInput = {
    id?: SortOrder
    query_id?: SortOrder
    chunk_id?: SortOrder
    score?: SortOrder
    rerank_score?: SortOrder
  }

  export type RagResultSumOrderByAggregateInput = {
    score?: SortOrder
    rerank_score?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type AgentStepListRelationFilter = {
    every?: AgentStepWhereInput
    some?: AgentStepWhereInput
    none?: AgentStepWhereInput
  }

  export type AgentStepOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AgentRunCountOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    status?: SortOrder
    plan?: SortOrder
    result?: SortOrder
    created_at?: SortOrder
  }

  export type AgentRunMaxOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    status?: SortOrder
    created_at?: SortOrder
  }

  export type AgentRunMinOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    status?: SortOrder
    created_at?: SortOrder
  }

  export type AgentRunScalarRelationFilter = {
    is?: AgentRunWhereInput
    isNot?: AgentRunWhereInput
  }

  export type AgentStepCountOrderByAggregateInput = {
    id?: SortOrder
    run_id?: SortOrder
    step_type?: SortOrder
    input?: SortOrder
    output?: SortOrder
    latency_ms?: SortOrder
    created_at?: SortOrder
  }

  export type AgentStepAvgOrderByAggregateInput = {
    latency_ms?: SortOrder
  }

  export type AgentStepMaxOrderByAggregateInput = {
    id?: SortOrder
    run_id?: SortOrder
    step_type?: SortOrder
    latency_ms?: SortOrder
    created_at?: SortOrder
  }

  export type AgentStepMinOrderByAggregateInput = {
    id?: SortOrder
    run_id?: SortOrder
    step_type?: SortOrder
    latency_ms?: SortOrder
    created_at?: SortOrder
  }

  export type AgentStepSumOrderByAggregateInput = {
    latency_ms?: SortOrder
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type SessionCountOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    started_at?: SortOrder
    ended_at?: SortOrder
  }

  export type SessionMaxOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    started_at?: SortOrder
    ended_at?: SortOrder
  }

  export type SessionMinOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    started_at?: SortOrder
    ended_at?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type DocumentChunkCreateNestedManyWithoutDocumentInput = {
    create?: XOR<DocumentChunkCreateWithoutDocumentInput, DocumentChunkUncheckedCreateWithoutDocumentInput> | DocumentChunkCreateWithoutDocumentInput[] | DocumentChunkUncheckedCreateWithoutDocumentInput[]
    connectOrCreate?: DocumentChunkCreateOrConnectWithoutDocumentInput | DocumentChunkCreateOrConnectWithoutDocumentInput[]
    createMany?: DocumentChunkCreateManyDocumentInputEnvelope
    connect?: DocumentChunkWhereUniqueInput | DocumentChunkWhereUniqueInput[]
  }

  export type DocumentChunkUncheckedCreateNestedManyWithoutDocumentInput = {
    create?: XOR<DocumentChunkCreateWithoutDocumentInput, DocumentChunkUncheckedCreateWithoutDocumentInput> | DocumentChunkCreateWithoutDocumentInput[] | DocumentChunkUncheckedCreateWithoutDocumentInput[]
    connectOrCreate?: DocumentChunkCreateOrConnectWithoutDocumentInput | DocumentChunkCreateOrConnectWithoutDocumentInput[]
    createMany?: DocumentChunkCreateManyDocumentInputEnvelope
    connect?: DocumentChunkWhereUniqueInput | DocumentChunkWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type DocumentChunkUpdateManyWithoutDocumentNestedInput = {
    create?: XOR<DocumentChunkCreateWithoutDocumentInput, DocumentChunkUncheckedCreateWithoutDocumentInput> | DocumentChunkCreateWithoutDocumentInput[] | DocumentChunkUncheckedCreateWithoutDocumentInput[]
    connectOrCreate?: DocumentChunkCreateOrConnectWithoutDocumentInput | DocumentChunkCreateOrConnectWithoutDocumentInput[]
    upsert?: DocumentChunkUpsertWithWhereUniqueWithoutDocumentInput | DocumentChunkUpsertWithWhereUniqueWithoutDocumentInput[]
    createMany?: DocumentChunkCreateManyDocumentInputEnvelope
    set?: DocumentChunkWhereUniqueInput | DocumentChunkWhereUniqueInput[]
    disconnect?: DocumentChunkWhereUniqueInput | DocumentChunkWhereUniqueInput[]
    delete?: DocumentChunkWhereUniqueInput | DocumentChunkWhereUniqueInput[]
    connect?: DocumentChunkWhereUniqueInput | DocumentChunkWhereUniqueInput[]
    update?: DocumentChunkUpdateWithWhereUniqueWithoutDocumentInput | DocumentChunkUpdateWithWhereUniqueWithoutDocumentInput[]
    updateMany?: DocumentChunkUpdateManyWithWhereWithoutDocumentInput | DocumentChunkUpdateManyWithWhereWithoutDocumentInput[]
    deleteMany?: DocumentChunkScalarWhereInput | DocumentChunkScalarWhereInput[]
  }

  export type DocumentChunkUncheckedUpdateManyWithoutDocumentNestedInput = {
    create?: XOR<DocumentChunkCreateWithoutDocumentInput, DocumentChunkUncheckedCreateWithoutDocumentInput> | DocumentChunkCreateWithoutDocumentInput[] | DocumentChunkUncheckedCreateWithoutDocumentInput[]
    connectOrCreate?: DocumentChunkCreateOrConnectWithoutDocumentInput | DocumentChunkCreateOrConnectWithoutDocumentInput[]
    upsert?: DocumentChunkUpsertWithWhereUniqueWithoutDocumentInput | DocumentChunkUpsertWithWhereUniqueWithoutDocumentInput[]
    createMany?: DocumentChunkCreateManyDocumentInputEnvelope
    set?: DocumentChunkWhereUniqueInput | DocumentChunkWhereUniqueInput[]
    disconnect?: DocumentChunkWhereUniqueInput | DocumentChunkWhereUniqueInput[]
    delete?: DocumentChunkWhereUniqueInput | DocumentChunkWhereUniqueInput[]
    connect?: DocumentChunkWhereUniqueInput | DocumentChunkWhereUniqueInput[]
    update?: DocumentChunkUpdateWithWhereUniqueWithoutDocumentInput | DocumentChunkUpdateWithWhereUniqueWithoutDocumentInput[]
    updateMany?: DocumentChunkUpdateManyWithWhereWithoutDocumentInput | DocumentChunkUpdateManyWithWhereWithoutDocumentInput[]
    deleteMany?: DocumentChunkScalarWhereInput | DocumentChunkScalarWhereInput[]
  }

  export type DocumentCreateNestedOneWithoutChunksInput = {
    create?: XOR<DocumentCreateWithoutChunksInput, DocumentUncheckedCreateWithoutChunksInput>
    connectOrCreate?: DocumentCreateOrConnectWithoutChunksInput
    connect?: DocumentWhereUniqueInput
  }

  export type EmbeddingMetadataCreateNestedOneWithoutChunkInput = {
    create?: XOR<EmbeddingMetadataCreateWithoutChunkInput, EmbeddingMetadataUncheckedCreateWithoutChunkInput>
    connectOrCreate?: EmbeddingMetadataCreateOrConnectWithoutChunkInput
    connect?: EmbeddingMetadataWhereUniqueInput
  }

  export type RagResultCreateNestedManyWithoutChunkInput = {
    create?: XOR<RagResultCreateWithoutChunkInput, RagResultUncheckedCreateWithoutChunkInput> | RagResultCreateWithoutChunkInput[] | RagResultUncheckedCreateWithoutChunkInput[]
    connectOrCreate?: RagResultCreateOrConnectWithoutChunkInput | RagResultCreateOrConnectWithoutChunkInput[]
    createMany?: RagResultCreateManyChunkInputEnvelope
    connect?: RagResultWhereUniqueInput | RagResultWhereUniqueInput[]
  }

  export type EmbeddingMetadataUncheckedCreateNestedOneWithoutChunkInput = {
    create?: XOR<EmbeddingMetadataCreateWithoutChunkInput, EmbeddingMetadataUncheckedCreateWithoutChunkInput>
    connectOrCreate?: EmbeddingMetadataCreateOrConnectWithoutChunkInput
    connect?: EmbeddingMetadataWhereUniqueInput
  }

  export type RagResultUncheckedCreateNestedManyWithoutChunkInput = {
    create?: XOR<RagResultCreateWithoutChunkInput, RagResultUncheckedCreateWithoutChunkInput> | RagResultCreateWithoutChunkInput[] | RagResultUncheckedCreateWithoutChunkInput[]
    connectOrCreate?: RagResultCreateOrConnectWithoutChunkInput | RagResultCreateOrConnectWithoutChunkInput[]
    createMany?: RagResultCreateManyChunkInputEnvelope
    connect?: RagResultWhereUniqueInput | RagResultWhereUniqueInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DocumentUpdateOneRequiredWithoutChunksNestedInput = {
    create?: XOR<DocumentCreateWithoutChunksInput, DocumentUncheckedCreateWithoutChunksInput>
    connectOrCreate?: DocumentCreateOrConnectWithoutChunksInput
    upsert?: DocumentUpsertWithoutChunksInput
    connect?: DocumentWhereUniqueInput
    update?: XOR<XOR<DocumentUpdateToOneWithWhereWithoutChunksInput, DocumentUpdateWithoutChunksInput>, DocumentUncheckedUpdateWithoutChunksInput>
  }

  export type EmbeddingMetadataUpdateOneWithoutChunkNestedInput = {
    create?: XOR<EmbeddingMetadataCreateWithoutChunkInput, EmbeddingMetadataUncheckedCreateWithoutChunkInput>
    connectOrCreate?: EmbeddingMetadataCreateOrConnectWithoutChunkInput
    upsert?: EmbeddingMetadataUpsertWithoutChunkInput
    disconnect?: EmbeddingMetadataWhereInput | boolean
    delete?: EmbeddingMetadataWhereInput | boolean
    connect?: EmbeddingMetadataWhereUniqueInput
    update?: XOR<XOR<EmbeddingMetadataUpdateToOneWithWhereWithoutChunkInput, EmbeddingMetadataUpdateWithoutChunkInput>, EmbeddingMetadataUncheckedUpdateWithoutChunkInput>
  }

  export type RagResultUpdateManyWithoutChunkNestedInput = {
    create?: XOR<RagResultCreateWithoutChunkInput, RagResultUncheckedCreateWithoutChunkInput> | RagResultCreateWithoutChunkInput[] | RagResultUncheckedCreateWithoutChunkInput[]
    connectOrCreate?: RagResultCreateOrConnectWithoutChunkInput | RagResultCreateOrConnectWithoutChunkInput[]
    upsert?: RagResultUpsertWithWhereUniqueWithoutChunkInput | RagResultUpsertWithWhereUniqueWithoutChunkInput[]
    createMany?: RagResultCreateManyChunkInputEnvelope
    set?: RagResultWhereUniqueInput | RagResultWhereUniqueInput[]
    disconnect?: RagResultWhereUniqueInput | RagResultWhereUniqueInput[]
    delete?: RagResultWhereUniqueInput | RagResultWhereUniqueInput[]
    connect?: RagResultWhereUniqueInput | RagResultWhereUniqueInput[]
    update?: RagResultUpdateWithWhereUniqueWithoutChunkInput | RagResultUpdateWithWhereUniqueWithoutChunkInput[]
    updateMany?: RagResultUpdateManyWithWhereWithoutChunkInput | RagResultUpdateManyWithWhereWithoutChunkInput[]
    deleteMany?: RagResultScalarWhereInput | RagResultScalarWhereInput[]
  }

  export type EmbeddingMetadataUncheckedUpdateOneWithoutChunkNestedInput = {
    create?: XOR<EmbeddingMetadataCreateWithoutChunkInput, EmbeddingMetadataUncheckedCreateWithoutChunkInput>
    connectOrCreate?: EmbeddingMetadataCreateOrConnectWithoutChunkInput
    upsert?: EmbeddingMetadataUpsertWithoutChunkInput
    disconnect?: EmbeddingMetadataWhereInput | boolean
    delete?: EmbeddingMetadataWhereInput | boolean
    connect?: EmbeddingMetadataWhereUniqueInput
    update?: XOR<XOR<EmbeddingMetadataUpdateToOneWithWhereWithoutChunkInput, EmbeddingMetadataUpdateWithoutChunkInput>, EmbeddingMetadataUncheckedUpdateWithoutChunkInput>
  }

  export type RagResultUncheckedUpdateManyWithoutChunkNestedInput = {
    create?: XOR<RagResultCreateWithoutChunkInput, RagResultUncheckedCreateWithoutChunkInput> | RagResultCreateWithoutChunkInput[] | RagResultUncheckedCreateWithoutChunkInput[]
    connectOrCreate?: RagResultCreateOrConnectWithoutChunkInput | RagResultCreateOrConnectWithoutChunkInput[]
    upsert?: RagResultUpsertWithWhereUniqueWithoutChunkInput | RagResultUpsertWithWhereUniqueWithoutChunkInput[]
    createMany?: RagResultCreateManyChunkInputEnvelope
    set?: RagResultWhereUniqueInput | RagResultWhereUniqueInput[]
    disconnect?: RagResultWhereUniqueInput | RagResultWhereUniqueInput[]
    delete?: RagResultWhereUniqueInput | RagResultWhereUniqueInput[]
    connect?: RagResultWhereUniqueInput | RagResultWhereUniqueInput[]
    update?: RagResultUpdateWithWhereUniqueWithoutChunkInput | RagResultUpdateWithWhereUniqueWithoutChunkInput[]
    updateMany?: RagResultUpdateManyWithWhereWithoutChunkInput | RagResultUpdateManyWithWhereWithoutChunkInput[]
    deleteMany?: RagResultScalarWhereInput | RagResultScalarWhereInput[]
  }

  export type DocumentChunkCreateNestedOneWithoutEmbedding_metadataInput = {
    create?: XOR<DocumentChunkCreateWithoutEmbedding_metadataInput, DocumentChunkUncheckedCreateWithoutEmbedding_metadataInput>
    connectOrCreate?: DocumentChunkCreateOrConnectWithoutEmbedding_metadataInput
    connect?: DocumentChunkWhereUniqueInput
  }

  export type DocumentChunkUpdateOneRequiredWithoutEmbedding_metadataNestedInput = {
    create?: XOR<DocumentChunkCreateWithoutEmbedding_metadataInput, DocumentChunkUncheckedCreateWithoutEmbedding_metadataInput>
    connectOrCreate?: DocumentChunkCreateOrConnectWithoutEmbedding_metadataInput
    upsert?: DocumentChunkUpsertWithoutEmbedding_metadataInput
    connect?: DocumentChunkWhereUniqueInput
    update?: XOR<XOR<DocumentChunkUpdateToOneWithWhereWithoutEmbedding_metadataInput, DocumentChunkUpdateWithoutEmbedding_metadataInput>, DocumentChunkUncheckedUpdateWithoutEmbedding_metadataInput>
  }

  export type RagResultCreateNestedManyWithoutQueryInput = {
    create?: XOR<RagResultCreateWithoutQueryInput, RagResultUncheckedCreateWithoutQueryInput> | RagResultCreateWithoutQueryInput[] | RagResultUncheckedCreateWithoutQueryInput[]
    connectOrCreate?: RagResultCreateOrConnectWithoutQueryInput | RagResultCreateOrConnectWithoutQueryInput[]
    createMany?: RagResultCreateManyQueryInputEnvelope
    connect?: RagResultWhereUniqueInput | RagResultWhereUniqueInput[]
  }

  export type RagResultUncheckedCreateNestedManyWithoutQueryInput = {
    create?: XOR<RagResultCreateWithoutQueryInput, RagResultUncheckedCreateWithoutQueryInput> | RagResultCreateWithoutQueryInput[] | RagResultUncheckedCreateWithoutQueryInput[]
    connectOrCreate?: RagResultCreateOrConnectWithoutQueryInput | RagResultCreateOrConnectWithoutQueryInput[]
    createMany?: RagResultCreateManyQueryInputEnvelope
    connect?: RagResultWhereUniqueInput | RagResultWhereUniqueInput[]
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type RagResultUpdateManyWithoutQueryNestedInput = {
    create?: XOR<RagResultCreateWithoutQueryInput, RagResultUncheckedCreateWithoutQueryInput> | RagResultCreateWithoutQueryInput[] | RagResultUncheckedCreateWithoutQueryInput[]
    connectOrCreate?: RagResultCreateOrConnectWithoutQueryInput | RagResultCreateOrConnectWithoutQueryInput[]
    upsert?: RagResultUpsertWithWhereUniqueWithoutQueryInput | RagResultUpsertWithWhereUniqueWithoutQueryInput[]
    createMany?: RagResultCreateManyQueryInputEnvelope
    set?: RagResultWhereUniqueInput | RagResultWhereUniqueInput[]
    disconnect?: RagResultWhereUniqueInput | RagResultWhereUniqueInput[]
    delete?: RagResultWhereUniqueInput | RagResultWhereUniqueInput[]
    connect?: RagResultWhereUniqueInput | RagResultWhereUniqueInput[]
    update?: RagResultUpdateWithWhereUniqueWithoutQueryInput | RagResultUpdateWithWhereUniqueWithoutQueryInput[]
    updateMany?: RagResultUpdateManyWithWhereWithoutQueryInput | RagResultUpdateManyWithWhereWithoutQueryInput[]
    deleteMany?: RagResultScalarWhereInput | RagResultScalarWhereInput[]
  }

  export type RagResultUncheckedUpdateManyWithoutQueryNestedInput = {
    create?: XOR<RagResultCreateWithoutQueryInput, RagResultUncheckedCreateWithoutQueryInput> | RagResultCreateWithoutQueryInput[] | RagResultUncheckedCreateWithoutQueryInput[]
    connectOrCreate?: RagResultCreateOrConnectWithoutQueryInput | RagResultCreateOrConnectWithoutQueryInput[]
    upsert?: RagResultUpsertWithWhereUniqueWithoutQueryInput | RagResultUpsertWithWhereUniqueWithoutQueryInput[]
    createMany?: RagResultCreateManyQueryInputEnvelope
    set?: RagResultWhereUniqueInput | RagResultWhereUniqueInput[]
    disconnect?: RagResultWhereUniqueInput | RagResultWhereUniqueInput[]
    delete?: RagResultWhereUniqueInput | RagResultWhereUniqueInput[]
    connect?: RagResultWhereUniqueInput | RagResultWhereUniqueInput[]
    update?: RagResultUpdateWithWhereUniqueWithoutQueryInput | RagResultUpdateWithWhereUniqueWithoutQueryInput[]
    updateMany?: RagResultUpdateManyWithWhereWithoutQueryInput | RagResultUpdateManyWithWhereWithoutQueryInput[]
    deleteMany?: RagResultScalarWhereInput | RagResultScalarWhereInput[]
  }

  export type RagQueryCreateNestedOneWithoutResultsInput = {
    create?: XOR<RagQueryCreateWithoutResultsInput, RagQueryUncheckedCreateWithoutResultsInput>
    connectOrCreate?: RagQueryCreateOrConnectWithoutResultsInput
    connect?: RagQueryWhereUniqueInput
  }

  export type DocumentChunkCreateNestedOneWithoutRag_resultsInput = {
    create?: XOR<DocumentChunkCreateWithoutRag_resultsInput, DocumentChunkUncheckedCreateWithoutRag_resultsInput>
    connectOrCreate?: DocumentChunkCreateOrConnectWithoutRag_resultsInput
    connect?: DocumentChunkWhereUniqueInput
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type RagQueryUpdateOneRequiredWithoutResultsNestedInput = {
    create?: XOR<RagQueryCreateWithoutResultsInput, RagQueryUncheckedCreateWithoutResultsInput>
    connectOrCreate?: RagQueryCreateOrConnectWithoutResultsInput
    upsert?: RagQueryUpsertWithoutResultsInput
    connect?: RagQueryWhereUniqueInput
    update?: XOR<XOR<RagQueryUpdateToOneWithWhereWithoutResultsInput, RagQueryUpdateWithoutResultsInput>, RagQueryUncheckedUpdateWithoutResultsInput>
  }

  export type DocumentChunkUpdateOneRequiredWithoutRag_resultsNestedInput = {
    create?: XOR<DocumentChunkCreateWithoutRag_resultsInput, DocumentChunkUncheckedCreateWithoutRag_resultsInput>
    connectOrCreate?: DocumentChunkCreateOrConnectWithoutRag_resultsInput
    upsert?: DocumentChunkUpsertWithoutRag_resultsInput
    connect?: DocumentChunkWhereUniqueInput
    update?: XOR<XOR<DocumentChunkUpdateToOneWithWhereWithoutRag_resultsInput, DocumentChunkUpdateWithoutRag_resultsInput>, DocumentChunkUncheckedUpdateWithoutRag_resultsInput>
  }

  export type AgentStepCreateNestedManyWithoutRunInput = {
    create?: XOR<AgentStepCreateWithoutRunInput, AgentStepUncheckedCreateWithoutRunInput> | AgentStepCreateWithoutRunInput[] | AgentStepUncheckedCreateWithoutRunInput[]
    connectOrCreate?: AgentStepCreateOrConnectWithoutRunInput | AgentStepCreateOrConnectWithoutRunInput[]
    createMany?: AgentStepCreateManyRunInputEnvelope
    connect?: AgentStepWhereUniqueInput | AgentStepWhereUniqueInput[]
  }

  export type AgentStepUncheckedCreateNestedManyWithoutRunInput = {
    create?: XOR<AgentStepCreateWithoutRunInput, AgentStepUncheckedCreateWithoutRunInput> | AgentStepCreateWithoutRunInput[] | AgentStepUncheckedCreateWithoutRunInput[]
    connectOrCreate?: AgentStepCreateOrConnectWithoutRunInput | AgentStepCreateOrConnectWithoutRunInput[]
    createMany?: AgentStepCreateManyRunInputEnvelope
    connect?: AgentStepWhereUniqueInput | AgentStepWhereUniqueInput[]
  }

  export type AgentStepUpdateManyWithoutRunNestedInput = {
    create?: XOR<AgentStepCreateWithoutRunInput, AgentStepUncheckedCreateWithoutRunInput> | AgentStepCreateWithoutRunInput[] | AgentStepUncheckedCreateWithoutRunInput[]
    connectOrCreate?: AgentStepCreateOrConnectWithoutRunInput | AgentStepCreateOrConnectWithoutRunInput[]
    upsert?: AgentStepUpsertWithWhereUniqueWithoutRunInput | AgentStepUpsertWithWhereUniqueWithoutRunInput[]
    createMany?: AgentStepCreateManyRunInputEnvelope
    set?: AgentStepWhereUniqueInput | AgentStepWhereUniqueInput[]
    disconnect?: AgentStepWhereUniqueInput | AgentStepWhereUniqueInput[]
    delete?: AgentStepWhereUniqueInput | AgentStepWhereUniqueInput[]
    connect?: AgentStepWhereUniqueInput | AgentStepWhereUniqueInput[]
    update?: AgentStepUpdateWithWhereUniqueWithoutRunInput | AgentStepUpdateWithWhereUniqueWithoutRunInput[]
    updateMany?: AgentStepUpdateManyWithWhereWithoutRunInput | AgentStepUpdateManyWithWhereWithoutRunInput[]
    deleteMany?: AgentStepScalarWhereInput | AgentStepScalarWhereInput[]
  }

  export type AgentStepUncheckedUpdateManyWithoutRunNestedInput = {
    create?: XOR<AgentStepCreateWithoutRunInput, AgentStepUncheckedCreateWithoutRunInput> | AgentStepCreateWithoutRunInput[] | AgentStepUncheckedCreateWithoutRunInput[]
    connectOrCreate?: AgentStepCreateOrConnectWithoutRunInput | AgentStepCreateOrConnectWithoutRunInput[]
    upsert?: AgentStepUpsertWithWhereUniqueWithoutRunInput | AgentStepUpsertWithWhereUniqueWithoutRunInput[]
    createMany?: AgentStepCreateManyRunInputEnvelope
    set?: AgentStepWhereUniqueInput | AgentStepWhereUniqueInput[]
    disconnect?: AgentStepWhereUniqueInput | AgentStepWhereUniqueInput[]
    delete?: AgentStepWhereUniqueInput | AgentStepWhereUniqueInput[]
    connect?: AgentStepWhereUniqueInput | AgentStepWhereUniqueInput[]
    update?: AgentStepUpdateWithWhereUniqueWithoutRunInput | AgentStepUpdateWithWhereUniqueWithoutRunInput[]
    updateMany?: AgentStepUpdateManyWithWhereWithoutRunInput | AgentStepUpdateManyWithWhereWithoutRunInput[]
    deleteMany?: AgentStepScalarWhereInput | AgentStepScalarWhereInput[]
  }

  export type AgentRunCreateNestedOneWithoutStepsInput = {
    create?: XOR<AgentRunCreateWithoutStepsInput, AgentRunUncheckedCreateWithoutStepsInput>
    connectOrCreate?: AgentRunCreateOrConnectWithoutStepsInput
    connect?: AgentRunWhereUniqueInput
  }

  export type AgentRunUpdateOneRequiredWithoutStepsNestedInput = {
    create?: XOR<AgentRunCreateWithoutStepsInput, AgentRunUncheckedCreateWithoutStepsInput>
    connectOrCreate?: AgentRunCreateOrConnectWithoutStepsInput
    upsert?: AgentRunUpsertWithoutStepsInput
    connect?: AgentRunWhereUniqueInput
    update?: XOR<XOR<AgentRunUpdateToOneWithWhereWithoutStepsInput, AgentRunUpdateWithoutStepsInput>, AgentRunUncheckedUpdateWithoutStepsInput>
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type NestedUuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedUuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type DocumentChunkCreateWithoutDocumentInput = {
    id?: string
    chunk_index: number
    content: string
    token_count: number
    embedding_id?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    created_at?: Date | string
    embedding_metadata?: EmbeddingMetadataCreateNestedOneWithoutChunkInput
    rag_results?: RagResultCreateNestedManyWithoutChunkInput
  }

  export type DocumentChunkUncheckedCreateWithoutDocumentInput = {
    id?: string
    chunk_index: number
    content: string
    token_count: number
    embedding_id?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    created_at?: Date | string
    embedding_metadata?: EmbeddingMetadataUncheckedCreateNestedOneWithoutChunkInput
    rag_results?: RagResultUncheckedCreateNestedManyWithoutChunkInput
  }

  export type DocumentChunkCreateOrConnectWithoutDocumentInput = {
    where: DocumentChunkWhereUniqueInput
    create: XOR<DocumentChunkCreateWithoutDocumentInput, DocumentChunkUncheckedCreateWithoutDocumentInput>
  }

  export type DocumentChunkCreateManyDocumentInputEnvelope = {
    data: DocumentChunkCreateManyDocumentInput | DocumentChunkCreateManyDocumentInput[]
    skipDuplicates?: boolean
  }

  export type DocumentChunkUpsertWithWhereUniqueWithoutDocumentInput = {
    where: DocumentChunkWhereUniqueInput
    update: XOR<DocumentChunkUpdateWithoutDocumentInput, DocumentChunkUncheckedUpdateWithoutDocumentInput>
    create: XOR<DocumentChunkCreateWithoutDocumentInput, DocumentChunkUncheckedCreateWithoutDocumentInput>
  }

  export type DocumentChunkUpdateWithWhereUniqueWithoutDocumentInput = {
    where: DocumentChunkWhereUniqueInput
    data: XOR<DocumentChunkUpdateWithoutDocumentInput, DocumentChunkUncheckedUpdateWithoutDocumentInput>
  }

  export type DocumentChunkUpdateManyWithWhereWithoutDocumentInput = {
    where: DocumentChunkScalarWhereInput
    data: XOR<DocumentChunkUpdateManyMutationInput, DocumentChunkUncheckedUpdateManyWithoutDocumentInput>
  }

  export type DocumentChunkScalarWhereInput = {
    AND?: DocumentChunkScalarWhereInput | DocumentChunkScalarWhereInput[]
    OR?: DocumentChunkScalarWhereInput[]
    NOT?: DocumentChunkScalarWhereInput | DocumentChunkScalarWhereInput[]
    id?: UuidFilter<"DocumentChunk"> | string
    document_id?: UuidFilter<"DocumentChunk"> | string
    chunk_index?: IntFilter<"DocumentChunk"> | number
    content?: StringFilter<"DocumentChunk"> | string
    token_count?: IntFilter<"DocumentChunk"> | number
    embedding_id?: StringNullableFilter<"DocumentChunk"> | string | null
    metadata?: JsonNullableFilter<"DocumentChunk">
    created_at?: DateTimeFilter<"DocumentChunk"> | Date | string
  }

  export type DocumentCreateWithoutChunksInput = {
    id?: string
    source: string
    title: string
    content_hash: string
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type DocumentUncheckedCreateWithoutChunksInput = {
    id?: string
    source: string
    title: string
    content_hash: string
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type DocumentCreateOrConnectWithoutChunksInput = {
    where: DocumentWhereUniqueInput
    create: XOR<DocumentCreateWithoutChunksInput, DocumentUncheckedCreateWithoutChunksInput>
  }

  export type EmbeddingMetadataCreateWithoutChunkInput = {
    id?: string
    vector_db_id: string
    model: string
    created_at?: Date | string
  }

  export type EmbeddingMetadataUncheckedCreateWithoutChunkInput = {
    id?: string
    vector_db_id: string
    model: string
    created_at?: Date | string
  }

  export type EmbeddingMetadataCreateOrConnectWithoutChunkInput = {
    where: EmbeddingMetadataWhereUniqueInput
    create: XOR<EmbeddingMetadataCreateWithoutChunkInput, EmbeddingMetadataUncheckedCreateWithoutChunkInput>
  }

  export type RagResultCreateWithoutChunkInput = {
    id?: string
    score: number
    rerank_score?: number | null
    query: RagQueryCreateNestedOneWithoutResultsInput
  }

  export type RagResultUncheckedCreateWithoutChunkInput = {
    id?: string
    query_id: string
    score: number
    rerank_score?: number | null
  }

  export type RagResultCreateOrConnectWithoutChunkInput = {
    where: RagResultWhereUniqueInput
    create: XOR<RagResultCreateWithoutChunkInput, RagResultUncheckedCreateWithoutChunkInput>
  }

  export type RagResultCreateManyChunkInputEnvelope = {
    data: RagResultCreateManyChunkInput | RagResultCreateManyChunkInput[]
    skipDuplicates?: boolean
  }

  export type DocumentUpsertWithoutChunksInput = {
    update: XOR<DocumentUpdateWithoutChunksInput, DocumentUncheckedUpdateWithoutChunksInput>
    create: XOR<DocumentCreateWithoutChunksInput, DocumentUncheckedCreateWithoutChunksInput>
    where?: DocumentWhereInput
  }

  export type DocumentUpdateToOneWithWhereWithoutChunksInput = {
    where?: DocumentWhereInput
    data: XOR<DocumentUpdateWithoutChunksInput, DocumentUncheckedUpdateWithoutChunksInput>
  }

  export type DocumentUpdateWithoutChunksInput = {
    id?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    content_hash?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DocumentUncheckedUpdateWithoutChunksInput = {
    id?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    content_hash?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmbeddingMetadataUpsertWithoutChunkInput = {
    update: XOR<EmbeddingMetadataUpdateWithoutChunkInput, EmbeddingMetadataUncheckedUpdateWithoutChunkInput>
    create: XOR<EmbeddingMetadataCreateWithoutChunkInput, EmbeddingMetadataUncheckedCreateWithoutChunkInput>
    where?: EmbeddingMetadataWhereInput
  }

  export type EmbeddingMetadataUpdateToOneWithWhereWithoutChunkInput = {
    where?: EmbeddingMetadataWhereInput
    data: XOR<EmbeddingMetadataUpdateWithoutChunkInput, EmbeddingMetadataUncheckedUpdateWithoutChunkInput>
  }

  export type EmbeddingMetadataUpdateWithoutChunkInput = {
    id?: StringFieldUpdateOperationsInput | string
    vector_db_id?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmbeddingMetadataUncheckedUpdateWithoutChunkInput = {
    id?: StringFieldUpdateOperationsInput | string
    vector_db_id?: StringFieldUpdateOperationsInput | string
    model?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RagResultUpsertWithWhereUniqueWithoutChunkInput = {
    where: RagResultWhereUniqueInput
    update: XOR<RagResultUpdateWithoutChunkInput, RagResultUncheckedUpdateWithoutChunkInput>
    create: XOR<RagResultCreateWithoutChunkInput, RagResultUncheckedCreateWithoutChunkInput>
  }

  export type RagResultUpdateWithWhereUniqueWithoutChunkInput = {
    where: RagResultWhereUniqueInput
    data: XOR<RagResultUpdateWithoutChunkInput, RagResultUncheckedUpdateWithoutChunkInput>
  }

  export type RagResultUpdateManyWithWhereWithoutChunkInput = {
    where: RagResultScalarWhereInput
    data: XOR<RagResultUpdateManyMutationInput, RagResultUncheckedUpdateManyWithoutChunkInput>
  }

  export type RagResultScalarWhereInput = {
    AND?: RagResultScalarWhereInput | RagResultScalarWhereInput[]
    OR?: RagResultScalarWhereInput[]
    NOT?: RagResultScalarWhereInput | RagResultScalarWhereInput[]
    id?: UuidFilter<"RagResult"> | string
    query_id?: UuidFilter<"RagResult"> | string
    chunk_id?: UuidFilter<"RagResult"> | string
    score?: FloatFilter<"RagResult"> | number
    rerank_score?: FloatNullableFilter<"RagResult"> | number | null
  }

  export type DocumentChunkCreateWithoutEmbedding_metadataInput = {
    id?: string
    chunk_index: number
    content: string
    token_count: number
    embedding_id?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    created_at?: Date | string
    document: DocumentCreateNestedOneWithoutChunksInput
    rag_results?: RagResultCreateNestedManyWithoutChunkInput
  }

  export type DocumentChunkUncheckedCreateWithoutEmbedding_metadataInput = {
    id?: string
    document_id: string
    chunk_index: number
    content: string
    token_count: number
    embedding_id?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    created_at?: Date | string
    rag_results?: RagResultUncheckedCreateNestedManyWithoutChunkInput
  }

  export type DocumentChunkCreateOrConnectWithoutEmbedding_metadataInput = {
    where: DocumentChunkWhereUniqueInput
    create: XOR<DocumentChunkCreateWithoutEmbedding_metadataInput, DocumentChunkUncheckedCreateWithoutEmbedding_metadataInput>
  }

  export type DocumentChunkUpsertWithoutEmbedding_metadataInput = {
    update: XOR<DocumentChunkUpdateWithoutEmbedding_metadataInput, DocumentChunkUncheckedUpdateWithoutEmbedding_metadataInput>
    create: XOR<DocumentChunkCreateWithoutEmbedding_metadataInput, DocumentChunkUncheckedCreateWithoutEmbedding_metadataInput>
    where?: DocumentChunkWhereInput
  }

  export type DocumentChunkUpdateToOneWithWhereWithoutEmbedding_metadataInput = {
    where?: DocumentChunkWhereInput
    data: XOR<DocumentChunkUpdateWithoutEmbedding_metadataInput, DocumentChunkUncheckedUpdateWithoutEmbedding_metadataInput>
  }

  export type DocumentChunkUpdateWithoutEmbedding_metadataInput = {
    id?: StringFieldUpdateOperationsInput | string
    chunk_index?: IntFieldUpdateOperationsInput | number
    content?: StringFieldUpdateOperationsInput | string
    token_count?: IntFieldUpdateOperationsInput | number
    embedding_id?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    document?: DocumentUpdateOneRequiredWithoutChunksNestedInput
    rag_results?: RagResultUpdateManyWithoutChunkNestedInput
  }

  export type DocumentChunkUncheckedUpdateWithoutEmbedding_metadataInput = {
    id?: StringFieldUpdateOperationsInput | string
    document_id?: StringFieldUpdateOperationsInput | string
    chunk_index?: IntFieldUpdateOperationsInput | number
    content?: StringFieldUpdateOperationsInput | string
    token_count?: IntFieldUpdateOperationsInput | number
    embedding_id?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    rag_results?: RagResultUncheckedUpdateManyWithoutChunkNestedInput
  }

  export type RagResultCreateWithoutQueryInput = {
    id?: string
    score: number
    rerank_score?: number | null
    chunk: DocumentChunkCreateNestedOneWithoutRag_resultsInput
  }

  export type RagResultUncheckedCreateWithoutQueryInput = {
    id?: string
    chunk_id: string
    score: number
    rerank_score?: number | null
  }

  export type RagResultCreateOrConnectWithoutQueryInput = {
    where: RagResultWhereUniqueInput
    create: XOR<RagResultCreateWithoutQueryInput, RagResultUncheckedCreateWithoutQueryInput>
  }

  export type RagResultCreateManyQueryInputEnvelope = {
    data: RagResultCreateManyQueryInput | RagResultCreateManyQueryInput[]
    skipDuplicates?: boolean
  }

  export type RagResultUpsertWithWhereUniqueWithoutQueryInput = {
    where: RagResultWhereUniqueInput
    update: XOR<RagResultUpdateWithoutQueryInput, RagResultUncheckedUpdateWithoutQueryInput>
    create: XOR<RagResultCreateWithoutQueryInput, RagResultUncheckedCreateWithoutQueryInput>
  }

  export type RagResultUpdateWithWhereUniqueWithoutQueryInput = {
    where: RagResultWhereUniqueInput
    data: XOR<RagResultUpdateWithoutQueryInput, RagResultUncheckedUpdateWithoutQueryInput>
  }

  export type RagResultUpdateManyWithWhereWithoutQueryInput = {
    where: RagResultScalarWhereInput
    data: XOR<RagResultUpdateManyMutationInput, RagResultUncheckedUpdateManyWithoutQueryInput>
  }

  export type RagQueryCreateWithoutResultsInput = {
    id?: string
    user_id: string
    query: string
    query_hash: string
    embedding_cached?: boolean
    created_at?: Date | string
  }

  export type RagQueryUncheckedCreateWithoutResultsInput = {
    id?: string
    user_id: string
    query: string
    query_hash: string
    embedding_cached?: boolean
    created_at?: Date | string
  }

  export type RagQueryCreateOrConnectWithoutResultsInput = {
    where: RagQueryWhereUniqueInput
    create: XOR<RagQueryCreateWithoutResultsInput, RagQueryUncheckedCreateWithoutResultsInput>
  }

  export type DocumentChunkCreateWithoutRag_resultsInput = {
    id?: string
    chunk_index: number
    content: string
    token_count: number
    embedding_id?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    created_at?: Date | string
    document: DocumentCreateNestedOneWithoutChunksInput
    embedding_metadata?: EmbeddingMetadataCreateNestedOneWithoutChunkInput
  }

  export type DocumentChunkUncheckedCreateWithoutRag_resultsInput = {
    id?: string
    document_id: string
    chunk_index: number
    content: string
    token_count: number
    embedding_id?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    created_at?: Date | string
    embedding_metadata?: EmbeddingMetadataUncheckedCreateNestedOneWithoutChunkInput
  }

  export type DocumentChunkCreateOrConnectWithoutRag_resultsInput = {
    where: DocumentChunkWhereUniqueInput
    create: XOR<DocumentChunkCreateWithoutRag_resultsInput, DocumentChunkUncheckedCreateWithoutRag_resultsInput>
  }

  export type RagQueryUpsertWithoutResultsInput = {
    update: XOR<RagQueryUpdateWithoutResultsInput, RagQueryUncheckedUpdateWithoutResultsInput>
    create: XOR<RagQueryCreateWithoutResultsInput, RagQueryUncheckedCreateWithoutResultsInput>
    where?: RagQueryWhereInput
  }

  export type RagQueryUpdateToOneWithWhereWithoutResultsInput = {
    where?: RagQueryWhereInput
    data: XOR<RagQueryUpdateWithoutResultsInput, RagQueryUncheckedUpdateWithoutResultsInput>
  }

  export type RagQueryUpdateWithoutResultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    query?: StringFieldUpdateOperationsInput | string
    query_hash?: StringFieldUpdateOperationsInput | string
    embedding_cached?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RagQueryUncheckedUpdateWithoutResultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    query?: StringFieldUpdateOperationsInput | string
    query_hash?: StringFieldUpdateOperationsInput | string
    embedding_cached?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DocumentChunkUpsertWithoutRag_resultsInput = {
    update: XOR<DocumentChunkUpdateWithoutRag_resultsInput, DocumentChunkUncheckedUpdateWithoutRag_resultsInput>
    create: XOR<DocumentChunkCreateWithoutRag_resultsInput, DocumentChunkUncheckedCreateWithoutRag_resultsInput>
    where?: DocumentChunkWhereInput
  }

  export type DocumentChunkUpdateToOneWithWhereWithoutRag_resultsInput = {
    where?: DocumentChunkWhereInput
    data: XOR<DocumentChunkUpdateWithoutRag_resultsInput, DocumentChunkUncheckedUpdateWithoutRag_resultsInput>
  }

  export type DocumentChunkUpdateWithoutRag_resultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    chunk_index?: IntFieldUpdateOperationsInput | number
    content?: StringFieldUpdateOperationsInput | string
    token_count?: IntFieldUpdateOperationsInput | number
    embedding_id?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    document?: DocumentUpdateOneRequiredWithoutChunksNestedInput
    embedding_metadata?: EmbeddingMetadataUpdateOneWithoutChunkNestedInput
  }

  export type DocumentChunkUncheckedUpdateWithoutRag_resultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    document_id?: StringFieldUpdateOperationsInput | string
    chunk_index?: IntFieldUpdateOperationsInput | number
    content?: StringFieldUpdateOperationsInput | string
    token_count?: IntFieldUpdateOperationsInput | number
    embedding_id?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    embedding_metadata?: EmbeddingMetadataUncheckedUpdateOneWithoutChunkNestedInput
  }

  export type AgentStepCreateWithoutRunInput = {
    id?: string
    step_type: string
    input?: NullableJsonNullValueInput | InputJsonValue
    output?: NullableJsonNullValueInput | InputJsonValue
    latency_ms: number
    created_at?: Date | string
  }

  export type AgentStepUncheckedCreateWithoutRunInput = {
    id?: string
    step_type: string
    input?: NullableJsonNullValueInput | InputJsonValue
    output?: NullableJsonNullValueInput | InputJsonValue
    latency_ms: number
    created_at?: Date | string
  }

  export type AgentStepCreateOrConnectWithoutRunInput = {
    where: AgentStepWhereUniqueInput
    create: XOR<AgentStepCreateWithoutRunInput, AgentStepUncheckedCreateWithoutRunInput>
  }

  export type AgentStepCreateManyRunInputEnvelope = {
    data: AgentStepCreateManyRunInput | AgentStepCreateManyRunInput[]
    skipDuplicates?: boolean
  }

  export type AgentStepUpsertWithWhereUniqueWithoutRunInput = {
    where: AgentStepWhereUniqueInput
    update: XOR<AgentStepUpdateWithoutRunInput, AgentStepUncheckedUpdateWithoutRunInput>
    create: XOR<AgentStepCreateWithoutRunInput, AgentStepUncheckedCreateWithoutRunInput>
  }

  export type AgentStepUpdateWithWhereUniqueWithoutRunInput = {
    where: AgentStepWhereUniqueInput
    data: XOR<AgentStepUpdateWithoutRunInput, AgentStepUncheckedUpdateWithoutRunInput>
  }

  export type AgentStepUpdateManyWithWhereWithoutRunInput = {
    where: AgentStepScalarWhereInput
    data: XOR<AgentStepUpdateManyMutationInput, AgentStepUncheckedUpdateManyWithoutRunInput>
  }

  export type AgentStepScalarWhereInput = {
    AND?: AgentStepScalarWhereInput | AgentStepScalarWhereInput[]
    OR?: AgentStepScalarWhereInput[]
    NOT?: AgentStepScalarWhereInput | AgentStepScalarWhereInput[]
    id?: UuidFilter<"AgentStep"> | string
    run_id?: UuidFilter<"AgentStep"> | string
    step_type?: StringFilter<"AgentStep"> | string
    input?: JsonNullableFilter<"AgentStep">
    output?: JsonNullableFilter<"AgentStep">
    latency_ms?: IntFilter<"AgentStep"> | number
    created_at?: DateTimeFilter<"AgentStep"> | Date | string
  }

  export type AgentRunCreateWithoutStepsInput = {
    id?: string
    user_id: string
    status: string
    plan?: NullableJsonNullValueInput | InputJsonValue
    result?: NullableJsonNullValueInput | InputJsonValue
    created_at?: Date | string
  }

  export type AgentRunUncheckedCreateWithoutStepsInput = {
    id?: string
    user_id: string
    status: string
    plan?: NullableJsonNullValueInput | InputJsonValue
    result?: NullableJsonNullValueInput | InputJsonValue
    created_at?: Date | string
  }

  export type AgentRunCreateOrConnectWithoutStepsInput = {
    where: AgentRunWhereUniqueInput
    create: XOR<AgentRunCreateWithoutStepsInput, AgentRunUncheckedCreateWithoutStepsInput>
  }

  export type AgentRunUpsertWithoutStepsInput = {
    update: XOR<AgentRunUpdateWithoutStepsInput, AgentRunUncheckedUpdateWithoutStepsInput>
    create: XOR<AgentRunCreateWithoutStepsInput, AgentRunUncheckedCreateWithoutStepsInput>
    where?: AgentRunWhereInput
  }

  export type AgentRunUpdateToOneWithWhereWithoutStepsInput = {
    where?: AgentRunWhereInput
    data: XOR<AgentRunUpdateWithoutStepsInput, AgentRunUncheckedUpdateWithoutStepsInput>
  }

  export type AgentRunUpdateWithoutStepsInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    plan?: NullableJsonNullValueInput | InputJsonValue
    result?: NullableJsonNullValueInput | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AgentRunUncheckedUpdateWithoutStepsInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    plan?: NullableJsonNullValueInput | InputJsonValue
    result?: NullableJsonNullValueInput | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DocumentChunkCreateManyDocumentInput = {
    id?: string
    chunk_index: number
    content: string
    token_count: number
    embedding_id?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    created_at?: Date | string
  }

  export type DocumentChunkUpdateWithoutDocumentInput = {
    id?: StringFieldUpdateOperationsInput | string
    chunk_index?: IntFieldUpdateOperationsInput | number
    content?: StringFieldUpdateOperationsInput | string
    token_count?: IntFieldUpdateOperationsInput | number
    embedding_id?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    embedding_metadata?: EmbeddingMetadataUpdateOneWithoutChunkNestedInput
    rag_results?: RagResultUpdateManyWithoutChunkNestedInput
  }

  export type DocumentChunkUncheckedUpdateWithoutDocumentInput = {
    id?: StringFieldUpdateOperationsInput | string
    chunk_index?: IntFieldUpdateOperationsInput | number
    content?: StringFieldUpdateOperationsInput | string
    token_count?: IntFieldUpdateOperationsInput | number
    embedding_id?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    embedding_metadata?: EmbeddingMetadataUncheckedUpdateOneWithoutChunkNestedInput
    rag_results?: RagResultUncheckedUpdateManyWithoutChunkNestedInput
  }

  export type DocumentChunkUncheckedUpdateManyWithoutDocumentInput = {
    id?: StringFieldUpdateOperationsInput | string
    chunk_index?: IntFieldUpdateOperationsInput | number
    content?: StringFieldUpdateOperationsInput | string
    token_count?: IntFieldUpdateOperationsInput | number
    embedding_id?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RagResultCreateManyChunkInput = {
    id?: string
    query_id: string
    score: number
    rerank_score?: number | null
  }

  export type RagResultUpdateWithoutChunkInput = {
    id?: StringFieldUpdateOperationsInput | string
    score?: FloatFieldUpdateOperationsInput | number
    rerank_score?: NullableFloatFieldUpdateOperationsInput | number | null
    query?: RagQueryUpdateOneRequiredWithoutResultsNestedInput
  }

  export type RagResultUncheckedUpdateWithoutChunkInput = {
    id?: StringFieldUpdateOperationsInput | string
    query_id?: StringFieldUpdateOperationsInput | string
    score?: FloatFieldUpdateOperationsInput | number
    rerank_score?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type RagResultUncheckedUpdateManyWithoutChunkInput = {
    id?: StringFieldUpdateOperationsInput | string
    query_id?: StringFieldUpdateOperationsInput | string
    score?: FloatFieldUpdateOperationsInput | number
    rerank_score?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type RagResultCreateManyQueryInput = {
    id?: string
    chunk_id: string
    score: number
    rerank_score?: number | null
  }

  export type RagResultUpdateWithoutQueryInput = {
    id?: StringFieldUpdateOperationsInput | string
    score?: FloatFieldUpdateOperationsInput | number
    rerank_score?: NullableFloatFieldUpdateOperationsInput | number | null
    chunk?: DocumentChunkUpdateOneRequiredWithoutRag_resultsNestedInput
  }

  export type RagResultUncheckedUpdateWithoutQueryInput = {
    id?: StringFieldUpdateOperationsInput | string
    chunk_id?: StringFieldUpdateOperationsInput | string
    score?: FloatFieldUpdateOperationsInput | number
    rerank_score?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type RagResultUncheckedUpdateManyWithoutQueryInput = {
    id?: StringFieldUpdateOperationsInput | string
    chunk_id?: StringFieldUpdateOperationsInput | string
    score?: FloatFieldUpdateOperationsInput | number
    rerank_score?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type AgentStepCreateManyRunInput = {
    id?: string
    step_type: string
    input?: NullableJsonNullValueInput | InputJsonValue
    output?: NullableJsonNullValueInput | InputJsonValue
    latency_ms: number
    created_at?: Date | string
  }

  export type AgentStepUpdateWithoutRunInput = {
    id?: StringFieldUpdateOperationsInput | string
    step_type?: StringFieldUpdateOperationsInput | string
    input?: NullableJsonNullValueInput | InputJsonValue
    output?: NullableJsonNullValueInput | InputJsonValue
    latency_ms?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AgentStepUncheckedUpdateWithoutRunInput = {
    id?: StringFieldUpdateOperationsInput | string
    step_type?: StringFieldUpdateOperationsInput | string
    input?: NullableJsonNullValueInput | InputJsonValue
    output?: NullableJsonNullValueInput | InputJsonValue
    latency_ms?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AgentStepUncheckedUpdateManyWithoutRunInput = {
    id?: StringFieldUpdateOperationsInput | string
    step_type?: StringFieldUpdateOperationsInput | string
    input?: NullableJsonNullValueInput | InputJsonValue
    output?: NullableJsonNullValueInput | InputJsonValue
    latency_ms?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}