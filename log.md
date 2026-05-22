PS C:\Users\ProdAction\Project\NftWorking> node deploy-getgems-code.mjs
🚀 Deploy NFT Collection with Getgems Code

═══════════════════════════════════════════════════════════════
📦 NFT Item code hash: 77194588ec1d50128c6e277c6c45109c91fbbcb3439bfb61fbb1d6b532f94211
📦 Collection code hash: 64bb2d4661b5f2dc1a83bf5cbbe09e92ac0b460a1b879a5519386fca4c348bca

🔑 Wallet: kQBycgJ7cxTLe4Y84HG6tOGQgf-284Es4zJzVJM8R2h1U6tq
💰 Balance: 21.609763683 TON

📍 Collection Address: kQALxwwQstJcmu3FpldnNCUHBMIC3aRt_kGCn8lKltH5bijN

🚀 Deploying collection...
   Seqno: 269
   ✅ Transaction sent! Waiting for confirmation...

   Waiting... (30/30)
⚠️ Deployment timeout - check transaction status
PS C:\Users\ProdAction\Project\NftWorking> ping ya.ru

Обмен пакетами с ya.ru [77.88.55.242] с 32 байтами данных:
Ответ от 77.88.55.242: число байт=32 время=308мс TTL=53
Ответ от 77.88.55.242: число байт=32 время=235мс TTL=53
Ответ от 77.88.55.242: число байт=32 время=164мс TTL=53
Ответ от 77.88.55.242: число байт=32 время=162мс TTL=53

Статистика Ping для 77.88.55.242:
    Пакетов: отправлено = 4, получено = 4, потеряно = 0
    (0% потерь)
Приблизительное время приема-передачи в мс:
    Минимальное = 162мсек, Максимальное = 308 мсек, Среднее = 217 мсек
PS C:\Users\ProdAction\Project\NftWorking> node deploy-getgems-code.mjs
🚀 Deploy NFT Collection with Getgems Code

═══════════════════════════════════════════════════════════════
📦 NFT Item code hash: 77194588ec1d50128c6e277c6c45109c91fbbcb3439bfb61fbb1d6b532f94211
📦 Collection code hash: 64bb2d4661b5f2dc1a83bf5cbbe09e92ac0b460a1b879a5519386fca4c348bca

🔑 Wallet: kQBycgJ7cxTLe4Y84HG6tOGQgf-284Es4zJzVJM8R2h1U6tq
💰 Balance: 21.607683595 TON

📍 Collection Address: kQALxwwQstJcmu3FpldnNCUHBMIC3aRt_kGCn8lKltH5bijN

🚀 Deploying collection...
   Seqno: 270
<ref *1> AxiosError: timeout of 60000ms exceeded
    at RedirectableRequest.handleRequestTimeout (C:\Users\ProdAction\Project\NftWorking\node_modules\axios\dist\node\axios.cjs:3329:15)
    at RedirectableRequest.emit (node:events:509:28)
    at Timeout._onTimeout (C:\Users\ProdAction\Project\NftWorking\node_modules\follow-redirects\index.js:233:12)
    at listOnTimeout (node:internal/timers:605:17)
    at process.processTimers (node:internal/timers:541:7)
    at Axios.request (C:\Users\ProdAction\Project\NftWorking\node_modules\axios\dist\node\axios.cjs:4339:41)
    at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
    at async HttpApi.doCall (C:\Users\ProdAction\Project\NftWorking\node_modules\@ton\ton\dist\client\api\HttpApi.js:298:19)
    at async HttpApi.sendBoc (C:\Users\ProdAction\Project\NftWorking\node_modules\@ton\ton\dist\client\api\HttpApi.js:261:9)
    at async TonClient.sendFile (C:\Users\ProdAction\Project\NftWorking\node_modules\@ton\ton\dist\client\TonClient.js:189:9)
    at async Object.external (C:\Users\ProdAction\Project\NftWorking\node_modules\@ton\ton\dist\client\TonClient.js:427:13)
    at async WalletContractV4.send (C:\Users\ProdAction\Project\NftWorking\node_modules\@ton\ton\dist\wallets\v4\WalletContractV4.js:93:9)
    at async WalletContractV4.sendTransfer (C:\Users\ProdAction\Project\NftWorking\node_modules\@ton\ton\dist\wallets\v4\WalletContractV4.js:100:9)
    at async main (file:///C:/Users/ProdAction/Project/NftWorking/deploy-getgems-code.mjs:108:5) {
  isAxiosError: true,
  code: 'ECONNABORTED',
  config: {
    transitional: {
      silentJSONParsing: true,
      forcedJSONParsing: true,
      clarifyTimeoutError: false,
      legacyInterceptorReqResOrdering: true
    },
    adapter: [ 'xhr', 'http', 'fetch' ],
    transformRequest: [ [Function: transformRequest] ],
    transformResponse: [ [Function: transformResponse] ],
    timeout: 60000,
    xsrfCookieName: 'XSRF-TOKEN',
    xsrfHeaderName: 'X-XSRF-TOKEN',
    maxContentLength: -1,
    maxBodyLength: -1,
    env: { FormData: [Function], Blob: [class Blob] },
    validateStatus: [Function: validateStatus],
    headers: Object [AxiosHeaders] {
      Accept: 'application/json, text/plain, */*',
      'Content-Type': 'application/json',
      'X-Ton-Client-Version': '16.2.4',
      'X-API-Key': '79ba252a7c39669ac43007b260590ba1ea8906b7c303e86f7ad79723a6d1793e',
      'User-Agent': 'axios/1.15.0',
      'Content-Length': '1853',
      'Accept-Encoding': 'gzip, compress, deflate, br'
    },
    method: 'post',
    url: 'https://testnet.toncenter.com/api/v2/jsonRPC',
    data: '{"id":"1","jsonrpc":"2.0","method":"sendBoc","params":{"boc":"te6cckECJgEABS0AAeGIAOTkBPbmKZb3DHnA43VpwyED/23nAlnGZOapJniO0OqmB6NpD9mhk+7kfNDBHxiU5lpp7crtXiDzwZKnuf7GJtWfA4Gz+pTqs38/41zv8MAECcOPtlXuyYqiKj9+irquCDFNTRi7UHqL2AAACHAABAECaWIABeOGCFlpLk124tMrs5oSg4JhAW7SNv8gwU/kpUto/LcgL68IAAAAAAAAAAAAAAAAAAIyAhYBFP8A9KQT9LzyyAsDAgFiBA8CAs0FCgTn0QY4BIrfAA6GmBgLjYSK3wfSAYAOmP6Z/2omh9IGmf6mpqGEEINJ6cqClAXUcUG6+CgOhBCFRlgFa4QAhkZYKoAueLEn0BCmW1CeWP5Z+A54tkwCB9gHAbKLnjgvlwyJLgAPGBEuABcYES4AHxgRgZgeACQGBwgJAGA1AtM/UxO78uGSUxO6AfoA1DAoEDRZ8AaOEgGkQ0PIUAXPFhPLP8zMzMntVJJfBeIApjVwA9QwjjeAQPSWb6UgjikGpCCBAPq+k/LBj96BAZMhoFMlu/L0AvoA1DAiVEsw8AYjupMCpALeBJJsIeKz5jAyUERDE8hQBc8WE8s/zMzMye1UACwyNAH6QDBBRMhQBc8WE8s/zMzMye1UADyOFdTUMBA0QTDIUAXPFhPLP8zMzMntVOBfBIQP8vACASALDgIBIAwNAC0AcjLP/gozxbJcCDIywET9AD0AMsAyYAAbPkAdMjLAhLKB8v/ydCAAPUWvAEcCHwBXeAGMjLBVjPFlAE+gITy2sSzMzJcfsAgCASAQFQIBIBESAEO4tdMe1E0PpA0z/U1NQwECRfBNDUMdQw0HHIywcBzxbMyYAgEgExQAL7Xa/aiaH0gaZ/qamoYNiDoaYfph/0gGEAAttPR9qJofSBpn+pqahgKL4J4AjgA+ALAAJbyC32omh9IGmf6mpqGC3oahgsQDU4AOTkBPbmKZb3DHnA43VpwyED/23nAlnGZOapJniO0OqmAAAAAAAAAAEBcYJQBsAWh0dHBzOi8vbmFodXkub25saW5lL25mdC9vZy9qc29uL2NvbGxlY3Rpb24uanNvbj92PTMxART/APSkE/S88sgLGQIBYhokAgLOGyECASAcIALbDIhxwCSXwPg0NMDAXGwkl8D4PpA+kAx+gAxcdch+gAx+gAw8AIEs44UMGwiNFIyxwXy4ZUB+kDUMBAj8APgBtMf0z+CEF/MPRRSMLqOiTIQN14yQBPbPOAwNDQ1NYIQL8smohK64wJfBIQP8vCAdHwH2UTXHBfLhkfpAIfAB+kDSADH6AIIK+vCAG6EhlFMVoKHeItcLAcMAIJIGoZE24iDC//LhkiGOPoIQBRONkchQCc8WUAvPFnEkSRRURqBwgBDIywVQB88WUAX6AhXLahLLH8s/Im6zlFjPFwGRMuIByQH7ABBHlBAqN1viHgCCAo41JvABghDVMnbbEDdEAG1xcIAQyMsFUAfPFlAF+gIVy2oSyx/LPyJus5RYzxcBkTLiAckB+wCTMDI04lUC8AMAcnCCEIt3FzUFyMv/UATPFhAkgEBwgBDIywVQB88WUAX6AhXLahLLH8s/Im6zlFjPFwGRMuIByQH7AAARPpEMHC68uFNgAgEgIiMAOztRNDTP/pAINdJwgCafwH6QNQwECQQI+AwcFltbYAAdAPIyz9YzxYBzxbMye1UgAAmhH5/gBQBLADID6IAOTkBPbmKZb3DHnA43VpwyED/23nAlnGZOapJniO0OqnD0Lqkq"}}',
    allowAbsoluteUrls: true
  },
  request: <ref *2> Writable {
    _events: {
      close: undefined,
      error: [Function: handleRequestError],
      prefinish: undefined,
      finish: undefined,
      drain: undefined,
      response: [Function: handleResponse],
      socket: [Array],
      timeout: undefined,
      abort: undefined
    },
    _writableState: WritableState {
      highWaterMark: 16384,
      length: 0,
      corked: 0,
      onwrite: [Function (anonymous)],
      writelen: 0,
      bufferedIndex: 0,
      pendingcb: 0,
      Symbol(kState): 17581054,
      Symbol(kBufferedValue): null,
      Symbol(kErroredValue): [Circular *1]
    },
    _maxListeners: undefined,
    _options: {
      maxRedirects: 21,
      maxBodyLength: Infinity,
      protocol: 'https:',
      path: '/api/v2/jsonRPC',
      method: 'POST',
      headers: [Object: null prototype],
      agents: [Object],
      auth: undefined,
      family: undefined,
      beforeRedirect: [Function: dispatchBeforeRedirect],
      beforeRedirects: [Object],
      http2Options: undefined,
      hostname: 'testnet.toncenter.com',
      port: '',
      agent: undefined,
      nativeProtocols: [Object],
      sensitiveHeaders: [],
      pathname: '/api/v2/jsonRPC'
    },
    _ended: true,
    _ending: true,
    _redirectCount: 0,
    _redirects: [],
    _requestBodyLength: 1853,
    _requestBodyBuffers: [ [Object] ],
    _eventsCount: 3,
    _onNativeResponse: [Function (anonymous)],
    _headerFilter: /^(?:Authorization|Proxy-Authorization|Cookie)$/i,
    _currentRequest: ClientRequest {
      _events: [Object: null prototype],
      _eventsCount: 2,
      _maxListeners: undefined,
      outputData: [],
      outputSize: 0,
      writable: true,
      destroyed: true,
      _last: false,
      chunkedEncoding: false,
      shouldKeepAlive: true,
      maxRequestsOnConnectionReached: false,
      _defaultKeepAlive: true,
      useChunkedEncodingByDefault: true,
      sendDate: false,
      _removedConnection: false,
      _removedContLen: false,
      _removedTE: false,
      strictContentLength: false,
      _contentLength: 1853,
      _hasBody: true,
      _trailer: '',
      finished: true,
      _headerSent: true,
      _closed: false,
      _header: 'POST /api/v2/jsonRPC HTTP/1.1\r\n' +
        'Accept: application/json, text/plain, */*\r\n' +
        'Content-Type: application/json\r\n' +
        'X-Ton-Client-Version: 16.2.4\r\n' +
        'X-API-Key: 79ba252a7c39669ac43007b260590ba1ea8906b7c303e86f7ad79723a6d1793e\r\n' +
        'User-Agent: axios/1.15.0\r\n' +
        'Content-Length: 1853\r\n' +
        'Accept-Encoding: gzip, compress, deflate, br\r\n' +
        'Host: testnet.toncenter.com\r\n' +
        'Connection: keep-alive\r\n' +
        '\r\n',
      _keepAliveTimeout: 0,
      _onPendingData: [Function: nop],
      agent: [Agent],
      socketPath: undefined,
      method: 'POST',
      maxHeaderSize: undefined,
      insecureHTTPParser: undefined,
      joinDuplicateHeaders: undefined,
      _ended: false,
      res: null,
      aborted: false,
      timeoutCb: [Function: emitRequestTimeout],
      upgradeOrConnect: false,
      parser: null,
      maxHeadersCount: null,
      reusedSocket: true,
      host: 'testnet.toncenter.com',
      protocol: 'https:',
      _redirectable: [Circular *2],
      Symbol(shapeMode): false,
      Symbol(kCapture): false,
      Symbol(kBytesWritten): 0,
      Symbol(kNeedDrain): false,
      Symbol(corked): 0,
      Symbol(kChunkedBuffer): [],
      Symbol(kChunkedLength): 0,
      Symbol(kSocket): [TLSSocket],
      Symbol(kOutHeaders): [Object: null prototype],
      Symbol(errored): null,
      Symbol(kHighWaterMark): 16384,
      Symbol(kRejectNonStandardBodyWrites): false,
      Symbol(kPath): '/api/v2/jsonRPC',
      Symbol(kUniqueHeaders): null,
      Symbol(kError): [Circular *1]
    },
    _currentUrl: 'https://testnet.toncenter.com/api/v2/jsonRPC',
    _timeout: null,
    Symbol(shapeMode): true,
    Symbol(kCapture): false
  }
}
PS C:\Users\ProdAction\Project\NftWorking> node deploy-getgems-code.mjs
🚀 Deploy NFT Collection with Getgems Code

═══════════════════════════════════════════════════════════════
📦 NFT Item code hash: 77194588ec1d50128c6e277c6c45109c91fbbcb3439bfb61fbb1d6b532f94211
📦 Collection code hash: 64bb2d4661b5f2dc1a83bf5cbbe09e92ac0b460a1b879a5519386fca4c348bca

🔑 Wallet: kQBycgJ7cxTLe4Y84HG6tOGQgf-284Es4zJzVJM8R2h1U6tq
💰 Balance: 21.605603512 TON

📍 Collection Address: kQALxwwQstJcmu3FpldnNCUHBMIC3aRt_kGCn8lKltH5bijN

🚀 Deploying collection...
   Seqno: 271
<ref *1> AxiosError: timeout of 60000ms exceeded
    at RedirectableRequest.handleRequestTimeout (C:\Users\ProdAction\Project\NftWorking\node_modules\axios\dist\node\axios.cjs:3329:15)
    at RedirectableRequest.emit (node:events:509:28)
    at Timeout._onTimeout (C:\Users\ProdAction\Project\NftWorking\node_modules\follow-redirects\index.js:233:12)
    at listOnTimeout (node:internal/timers:605:17)
    at process.processTimers (node:internal/timers:541:7)
    at Axios.request (C:\Users\ProdAction\Project\NftWorking\node_modules\axios\dist\node\axios.cjs:4339:41)
    at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
    at async HttpApi.doCall (C:\Users\ProdAction\Project\NftWorking\node_modules\@ton\ton\dist\client\api\HttpApi.js:298:19)
    at async HttpApi.sendBoc (C:\Users\ProdAction\Project\NftWorking\node_modules\@ton\ton\dist\client\api\HttpApi.js:261:9)
    at async TonClient.sendFile (C:\Users\ProdAction\Project\NftWorking\node_modules\@ton\ton\dist\client\TonClient.js:189:9)
    at async Object.external (C:\Users\ProdAction\Project\NftWorking\node_modules\@ton\ton\dist\client\TonClient.js:427:13)
    at async WalletContractV4.send (C:\Users\ProdAction\Project\NftWorking\node_modules\@ton\ton\dist\wallets\v4\WalletContractV4.js:93:9)
    at async WalletContractV4.sendTransfer (C:\Users\ProdAction\Project\NftWorking\node_modules\@ton\ton\dist\wallets\v4\WalletContractV4.js:100:9)
    at async main (file:///C:/Users/ProdAction/Project/NftWorking/deploy-getgems-code.mjs:108:5) {
  isAxiosError: true,
  code: 'ECONNABORTED',
  config: {
    transitional: {
      silentJSONParsing: true,
      forcedJSONParsing: true,
      clarifyTimeoutError: false,
      legacyInterceptorReqResOrdering: true
    },
    adapter: [ 'xhr', 'http', 'fetch' ],
    transformRequest: [ [Function: transformRequest] ],
    transformResponse: [ [Function: transformResponse] ],
    timeout: 60000,
    xsrfCookieName: 'XSRF-TOKEN',
    xsrfHeaderName: 'X-XSRF-TOKEN',
    maxContentLength: -1,
    maxBodyLength: -1,
    env: { FormData: [Function], Blob: [class Blob] },
    validateStatus: [Function: validateStatus],
    headers: Object [AxiosHeaders] {
      Accept: 'application/json, text/plain, */*',
      'Content-Type': 'application/json',
      'X-Ton-Client-Version': '16.2.4',
      'X-API-Key': '79ba252a7c39669ac43007b260590ba1ea8906b7c303e86f7ad79723a6d1793e',
      'User-Agent': 'axios/1.15.0',
      'Content-Length': '1853',
      'Accept-Encoding': 'gzip, compress, deflate, br'
    },
    method: 'post',
    url: 'https://testnet.toncenter.com/api/v2/jsonRPC',
    data: '{"id":"1","jsonrpc":"2.0","method":"sendBoc","params":{"boc":"te6cckECJgEABS0AAeGIAOTkBPbmKZb3DHnA43VpwyED/23nAlnGZOapJniO0OqmAoDzN3tOBd1mZRNL/9NtG1HAaBHhs7VUr18DzV8I6z3HjlxxuFBqGQf4MaTj2SWYyMKDDL3iSqQTNq5/XnbsCFFNTRi7UHyRaAAACHgABAECaWIABeOGCFlpLk124tMrs5oSg4JhAW7SNv8gwU/kpUto/LcgL68IAAAAAAAAAAAAAAAAAAIyAhYBFP8A9KQT9LzyyAsDAgFiBA8CAs0FCgTn0QY4BIrfAA6GmBgLjYSK3wfSAYAOmP6Z/2omh9IGmf6mpqGEEINJ6cqClAXUcUG6+CgOhBCFRlgFa4QAhkZYKoAueLEn0BCmW1CeWP5Z+A54tkwCB9gHAbKLnjgvlwyJLgAPGBEuABcYES4AHxgRgZgeACQGBwgJAGA1AtM/UxO78uGSUxO6AfoA1DAoEDRZ8AaOEgGkQ0PIUAXPFhPLP8zMzMntVJJfBeIApjVwA9QwjjeAQPSWb6UgjikGpCCBAPq+k/LBj96BAZMhoFMlu/L0AvoA1DAiVEsw8AYjupMCpALeBJJsIeKz5jAyUERDE8hQBc8WE8s/zMzMye1UACwyNAH6QDBBRMhQBc8WE8s/zMzMye1UADyOFdTUMBA0QTDIUAXPFhPLP8zMzMntVOBfBIQP8vACASALDgIBIAwNAC0AcjLP/gozxbJcCDIywET9AD0AMsAyYAAbPkAdMjLAhLKB8v/ydCAAPUWvAEcCHwBXeAGMjLBVjPFlAE+gITy2sSzMzJcfsAgCASAQFQIBIBESAEO4tdMe1E0PpA0z/U1NQwECRfBNDUMdQw0HHIywcBzxbMyYAgEgExQAL7Xa/aiaH0gaZ/qamoYNiDoaYfph/0gGEAAttPR9qJofSBpn+pqahgKL4J4AjgA+ALAAJbyC32omh9IGmf6mpqGC3oahgsQDU4AOTkBPbmKZb3DHnA43VpwyED/23nAlnGZOapJniO0OqmAAAAAAAAAAEBcYJQBsAWh0dHBzOi8vbmFodXkub25saW5lL25mdC9vZy9qc29uL2NvbGxlY3Rpb24uanNvbj92PTMxART/APSkE/S88sgLGQIBYhokAgLOGyECASAcIALbDIhxwCSXwPg0NMDAXGwkl8D4PpA+kAx+gAxcdch+gAx+gAw8AIEs44UMGwiNFIyxwXy4ZUB+kDUMBAj8APgBtMf0z+CEF/MPRRSMLqOiTIQN14yQBPbPOAwNDQ1NYIQL8smohK64wJfBIQP8vCAdHwH2UTXHBfLhkfpAIfAB+kDSADH6AIIK+vCAG6EhlFMVoKHeItcLAcMAIJIGoZE24iDC//LhkiGOPoIQBRONkchQCc8WUAvPFnEkSRRURqBwgBDIywVQB88WUAX6AhXLahLLH8s/Im6zlFjPFwGRMuIByQH7ABBHlBAqN1viHgCCAo41JvABghDVMnbbEDdEAG1xcIAQyMsFUAfPFlAF+gIVy2oSyx/LPyJus5RYzxcBkTLiAckB+wCTMDI04lUC8AMAcnCCEIt3FzUFyMv/UATPFhAkgEBwgBDIywVQB88WUAX6AhXLahLLH8s/Im6zlFjPFwGRMuIByQH7AAARPpEMHC68uFNgAgEgIiMAOztRNDTP/pAINdJwgCafwH6QNQwECQQI+AwcFltbYAAdAPIyz9YzxYBzxbMye1UgAAmhH5/gBQBLADID6IAOTkBPbmKZb3DHnA43VpwyED/23nAlnGZOapJniO0OqnAPQ+k/"}}',
    allowAbsoluteUrls: true
  },
  request: <ref *2> Writable {
    _events: {
      close: undefined,
      error: [Function: handleRequestError],
      prefinish: undefined,
      finish: undefined,
      drain: undefined,
      response: [Function: handleResponse],
      socket: [Array],
      timeout: undefined,
      abort: undefined
    },
    _writableState: WritableState {
      highWaterMark: 16384,
      length: 0,
      corked: 0,
      onwrite: [Function (anonymous)],
      writelen: 0,
      bufferedIndex: 0,
      pendingcb: 0,
      Symbol(kState): 17581054,
      Symbol(kBufferedValue): null,
      Symbol(kErroredValue): [Circular *1]
    },
    _maxListeners: undefined,
    _options: {
      maxRedirects: 21,
      maxBodyLength: Infinity,
      protocol: 'https:',
      path: '/api/v2/jsonRPC',
      method: 'POST',
      headers: [Object: null prototype],
      agents: [Object],
      auth: undefined,
      family: undefined,
      beforeRedirect: [Function: dispatchBeforeRedirect],
      beforeRedirects: [Object],
      http2Options: undefined,
      hostname: 'testnet.toncenter.com',
      port: '',
      agent: undefined,
      nativeProtocols: [Object],
      sensitiveHeaders: [],
      pathname: '/api/v2/jsonRPC'
    },
    _ended: true,
    _ending: true,
    _redirectCount: 0,
    _redirects: [],
    _requestBodyLength: 1853,
    _requestBodyBuffers: [ [Object] ],
    _eventsCount: 3,
    _onNativeResponse: [Function (anonymous)],
    _headerFilter: /^(?:Authorization|Proxy-Authorization|Cookie)$/i,
    _currentRequest: ClientRequest {
      _events: [Object: null prototype],
      _eventsCount: 2,
      _maxListeners: undefined,
      outputData: [],
      outputSize: 0,
      writable: true,
      destroyed: true,
      _last: false,
      chunkedEncoding: false,
      shouldKeepAlive: true,
      maxRequestsOnConnectionReached: false,
      _defaultKeepAlive: true,
      useChunkedEncodingByDefault: true,
      sendDate: false,
      _removedConnection: false,
      _removedContLen: false,
      _removedTE: false,
      strictContentLength: false,
      _contentLength: 1853,
      _hasBody: true,
      _trailer: '',
      finished: true,
      _headerSent: true,
      _closed: false,
      _header: 'POST /api/v2/jsonRPC HTTP/1.1\r\n' +
        'Accept: application/json, text/plain, */*\r\n' +
        'Content-Type: application/json\r\n' +
        'X-Ton-Client-Version: 16.2.4\r\n' +
        'X-API-Key: 79ba252a7c39669ac43007b260590ba1ea8906b7c303e86f7ad79723a6d1793e\r\n' +
        'User-Agent: axios/1.15.0\r\n' +
        'Content-Length: 1853\r\n' +
        'Accept-Encoding: gzip, compress, deflate, br\r\n' +
        'Host: testnet.toncenter.com\r\n' +
        'Connection: keep-alive\r\n' +
        '\r\n',
      _keepAliveTimeout: 0,
      _onPendingData: [Function: nop],
      agent: [Agent],
      socketPath: undefined,
      method: 'POST',
      maxHeaderSize: undefined,
      insecureHTTPParser: undefined,
      joinDuplicateHeaders: undefined,
      _ended: false,
      res: null,
      aborted: false,
      timeoutCb: [Function: emitRequestTimeout],
      upgradeOrConnect: false,
      parser: null,
      maxHeadersCount: null,
      reusedSocket: true,
      host: 'testnet.toncenter.com',
      protocol: 'https:',
      _redirectable: [Circular *2],
      Symbol(shapeMode): false,
      Symbol(kCapture): false,
      Symbol(kBytesWritten): 0,
      Symbol(kNeedDrain): false,
      Symbol(corked): 0,
      Symbol(kChunkedBuffer): [],
      Symbol(kChunkedLength): 0,
      Symbol(kSocket): [TLSSocket],
      Symbol(kOutHeaders): [Object: null prototype],
      Symbol(errored): null,
      Symbol(kHighWaterMark): 16384,
      Symbol(kRejectNonStandardBodyWrites): false,
      Symbol(kPath): '/api/v2/jsonRPC',
      Symbol(kUniqueHeaders): null,
      Symbol(kError): [Circular *1]
    },
    _currentUrl: 'https://testnet.toncenter.com/api/v2/jsonRPC',
    _timeout: null,
    Symbol(shapeMode): true,
    Symbol(kCapture): false
  }
}
PS C:\Users\ProdAction\Project\NftWorking> ping ya.ru                  

Обмен пакетами с ya.ru [5.255.255.242] с 32 байтами данных:
Ответ от 5.255.255.242: число байт=32 время=205мс TTL=53
Ответ от 5.255.255.242: число байт=32 время=530мс TTL=53
Ответ от 5.255.255.242: число байт=32 время=418мс TTL=53
Ответ от 5.255.255.242: число байт=32 время=247мс TTL=53

Статистика Ping для 5.255.255.242:
    Пакетов: отправлено = 4, получено = 4, потеряно = 0
    (0% потерь)
Приблизительное время приема-передачи в мс:
    Минимальное = 205мсек, Максимальное = 530 мсек, Среднее = 350 мсек
PS C:\Users\ProdAction\Project\NftWorking> node deploy-getgems-code.mjs
🚀 Deploy NFT Collection with Getgems Code

═══════════════════════════════════════════════════════════════
📦 NFT Item code hash: 77194588ec1d50128c6e277c6c45109c91fbbcb3439bfb61fbb1d6b532f94211
📦 Collection code hash: 64bb2d4661b5f2dc1a83bf5cbbe09e92ac0b460a1b879a5519386fca4c348bca

🔑 Wallet: kQBycgJ7cxTLe4Y84HG6tOGQgf-284Es4zJzVJM8R2h1U6tq
💰 Balance: 21.603522691 TON

📍 Collection Address: kQALxwwQstJcmu3FpldnNCUHBMIC3aRt_kGCn8lKltH5bijN

🚀 Deploying collection...
   Seqno: 272
AxiosError: aborted
    at AxiosError.from (C:\Users\ProdAction\Project\NftWorking\node_modules\axios\dist\node\axios.cjs:874:24)
    at BrotliDecompress.handleStreamError (C:\Users\ProdAction\Project\NftWorking\node_modules\axios\dist\node\axios.cjs:3264:29)
    at BrotliDecompress.emit (node:events:521:24)
    at emitErrorNT (node:internal/streams/destroy:170:8)
    at emitErrorCloseNT (node:internal/streams/destroy:129:3)
    at process.processTicksAndRejections (node:internal/process/task_queues:90:21)
    at Axios.request (C:\Users\ProdAction\Project\NftWorking\node_modules\axios\dist\node\axios.cjs:4339:41)
    at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
    at async HttpApi.doCall (C:\Users\ProdAction\Project\NftWorking\node_modules\@ton\ton\dist\client\api\HttpApi.js:298:19)
    at async HttpApi.sendBoc (C:\Users\ProdAction\Project\NftWorking\node_modules\@ton\ton\dist\client\api\HttpApi.js:261:9)
    at async TonClient.sendFile (C:\Users\ProdAction\Project\NftWorking\node_modules\@ton\ton\dist\client\TonClient.js:189:9)
    at async Object.external (C:\Users\ProdAction\Project\NftWorking\node_modules\@ton\ton\dist\client\TonClient.js:427:13)
    at async WalletContractV4.send (C:\Users\ProdAction\Project\NftWorking\node_modules\@ton\ton\dist\wallets\v4\WalletContractV4.js:93:9)
    at async WalletContractV4.sendTransfer (C:\Users\ProdAction\Project\NftWorking\node_modules\@ton\ton\dist\wallets\v4\WalletContractV4.js:100:9)
    at async main (file:///C:/Users/ProdAction/Project/NftWorking/deploy-getgems-code.mjs:108:5) {
  isAxiosError: true,
  code: 'ECONNRESET',
  config: {
    transitional: {
      silentJSONParsing: true,
      forcedJSONParsing: true,
      clarifyTimeoutError: false,
      legacyInterceptorReqResOrdering: true
    },
    adapter: [ 'xhr', 'http', 'fetch' ],
    transformRequest: [ [Function: transformRequest] ],
    transformResponse: [ [Function: transformResponse] ],
    timeout: 60000,
    xsrfCookieName: 'XSRF-TOKEN',
    xsrfHeaderName: 'X-XSRF-TOKEN',
    maxContentLength: -1,
    maxBodyLength: -1,
    env: { FormData: [Function], Blob: [class Blob] },
    validateStatus: [Function: validateStatus],
    headers: Object [AxiosHeaders] {
      Accept: 'application/json, text/plain, */*',
      'Content-Type': 'application/json',
      'X-Ton-Client-Version': '16.2.4',
      'X-API-Key': '79ba252a7c39669ac43007b260590ba1ea8906b7c303e86f7ad79723a6d1793e',
      'User-Agent': 'axios/1.15.0',
      'Content-Length': '1853',
      'Accept-Encoding': 'gzip, compress, deflate, br'
    },
    method: 'post',
    url: 'https://testnet.toncenter.com/api/v2/jsonRPC',
    data: '{"id":"1","jsonrpc":"2.0","method":"sendBoc","params":{"boc":"te6cckECJgEABS0AAeGIAOTkBPbmKZb3DHnA43VpwyED/23nAlnGZOapJniO0OqmAjppeV/MOxOPYNCCXrHRebGeVn+bzuLm7E8S5tvK0IBty+EJ2KSZ9xofytEqqtgswDl+p5r/4Ig7MfhgMFbScFFNTRi7UHyViAAACIAABAECaWIABeOGCFlpLk124tMrs5oSg4JhAW7SNv8gwU/kpUto/LcgL68IAAAAAAAAAAAAAAAAAAIyAhYBFP8A9KQT9LzyyAsDAgFiBA8CAs0FCgTn0QY4BIrfAA6GmBgLjYSK3wfSAYAOmP6Z/2omh9IGmf6mpqGEEINJ6cqClAXUcUG6+CgOhBCFRlgFa4QAhkZYKoAueLEn0BCmW1CeWP5Z+A54tkwCB9gHAbKLnjgvlwyJLgAPGBEuABcYES4AHxgRgZgeACQGBwgJAGA1AtM/UxO78uGSUxO6AfoA1DAoEDRZ8AaOEgGkQ0PIUAXPFhPLP8zMzMntVJJfBeIApjVwA9QwjjeAQPSWb6UgjikGpCCBAPq+k/LBj96BAZMhoFMlu/L0AvoA1DAiVEsw8AYjupMCpALeBJJsIeKz5jAyUERDE8hQBc8WE8s/zMzMye1UACwyNAH6QDBBRMhQBc8WE8s/zMzMye1UADyOFdTUMBA0QTDIUAXPFhPLP8zMzMntVOBfBIQP8vACASALDgIBIAwNAC0AcjLP/gozxbJcCDIywET9AD0AMsAyYAAbPkAdMjLAhLKB8v/ydCAAPUWvAEcCHwBXeAGMjLBVjPFlAE+gITy2sSzMzJcfsAgCASAQFQIBIBESAEO4tdMe1E0PpA0z/U1NQwECRfBNDUMdQw0HHIywcBzxbMyYAgEgExQAL7Xa/aiaH0gaZ/qamoYNiDoaYfph/0gGEAAttPR9qJofSBpn+pqahgKL4J4AjgA+ALAAJbyC32omh9IGmf6mpqGC3oahgsQDU4AOTkBPbmKZb3DHnA43VpwyED/23nAlnGZOapJniO0OqmAAAAAAAAAAEBcYJQBsAWh0dHBzOi8vbmFodXkub25saW5lL25mdC9vZy9qc29uL2NvbGxlY3Rpb24uanNvbj92PTMxART/APSkE/S88sgLGQIBYhokAgLOGyECASAcIALbDIhxwCSXwPg0NMDAXGwkl8D4PpA+kAx+gAxcdch+gAx+gAw8AIEs44UMGwiNFIyxwXy4ZUB+kDUMBAj8APgBtMf0z+CEF/MPRRSMLqOiTIQN14yQBPbPOAwNDQ1NYIQL8smohK64wJfBIQP8vCAdHwH2UTXHBfLhkfpAIfAB+kDSADH6AIIK+vCAG6EhlFMVoKHeItcLAcMAIJIGoZE24iDC//LhkiGOPoIQBRONkchQCc8WUAvPFnEkSRRURqBwgBDIywVQB88WUAX6AhXLahLLH8s/Im6zlFjPFwGRMuIByQH7ABBHlBAqN1viHgCCAo41JvABghDVMnbbEDdEAG1xcIAQyMsFUAfPFlAF+gIVy2oSyx/LPyJus5RYzxcBkTLiAckB+wCTMDI04lUC8AMAcnCCEIt3FzUFyMv/UATPFhAkgEBwgBDIywVQB88WUAX6AhXLahLLH8s/Im6zlFjPFwGRMuIByQH7AAARPpEMHC68uFNgAgEgIiMAOztRNDTP/pAINdJwgCafwH6QNQwECQQI+AwcFltbYAAdAPIyz9YzxYBzxbMye1UgAAmhH5/gBQBLADID6IAOTkBPbmKZb3DHnA43VpwyED/23nAlnGZOapJniO0OqnBFTjYh"}}',
    allowAbsoluteUrls: true
  },
  request: <ref *1> ClientRequest {
    _events: [Object: null prototype] {
      abort: [Function (anonymous)],
      aborted: [Function (anonymous)],
      connect: [Function (anonymous)],
      error: [Function (anonymous)],
      socket: [Function (anonymous)],
      timeout: [Function (anonymous)],
      finish: [Function: requestOnFinish]
    },
    _eventsCount: 7,
    _maxListeners: undefined,
    outputData: [],
    outputSize: 0,
    writable: true,
    destroyed: true,
    _last: false,
    chunkedEncoding: false,
    shouldKeepAlive: true,
    maxRequestsOnConnectionReached: false,
    _defaultKeepAlive: true,
    useChunkedEncodingByDefault: true,
    sendDate: false,
    _removedConnection: false,
    _removedContLen: false,
    _removedTE: false,
    strictContentLength: false,
    _contentLength: 1853,
    _hasBody: true,
    _trailer: '',
    finished: true,
    _headerSent: true,
    _closed: true,
    _header: 'POST /api/v2/jsonRPC HTTP/1.1\r\n' +
      'Accept: application/json, text/plain, */*\r\n' +
      'Content-Type: application/json\r\n' +
      'X-Ton-Client-Version: 16.2.4\r\n' +
      'X-API-Key: 79ba252a7c39669ac43007b260590ba1ea8906b7c303e86f7ad79723a6d1793e\r\n' +
      'User-Agent: axios/1.15.0\r\n' +
      'Content-Length: 1853\r\n' +
      'Accept-Encoding: gzip, compress, deflate, br\r\n' +
      'Host: testnet.toncenter.com\r\n' +
      'Connection: keep-alive\r\n' +
      '\r\n',
    _keepAliveTimeout: 0,
    _onPendingData: [Function: nop],
    agent: Agent {
      _events: [Object: null prototype],
      _eventsCount: 2,
      _maxListeners: undefined,
      options: [Object: null prototype],
      defaultPort: 443,
      protocol: 'https:',
      requests: [Object: null prototype] {},
      sockets: [Object: null prototype] {},
      freeSockets: [Object: null prototype] {},
      keepAliveMsecs: 1000,
      keepAlive: true,
      maxSockets: Infinity,
      maxFreeSockets: 256,
      scheduling: 'lifo',
      maxTotalSockets: Infinity,
      totalSocketCount: 0,
      agentKeepAliveTimeoutBuffer: 1000,
      maxCachedSessions: 100,
      _sessionCache: [Object],
      Symbol(shapeMode): false,
      Symbol(kCapture): false
    },
    socketPath: undefined,
    method: 'POST',
    maxHeaderSize: undefined,
    insecureHTTPParser: undefined,
    joinDuplicateHeaders: undefined,
    _ended: false,
    res: IncomingMessage {
      _events: [Object],
      _readableState: [ReadableState],
      _maxListeners: undefined,
      socket: [TLSSocket],
      httpVersionMajor: 1,
      httpVersionMinor: 1,
      httpVersion: '1.1',
      complete: false,
      rawHeaders: [Array],
      rawTrailers: [],
      joinDuplicateHeaders: undefined,
      aborted: true,
      upgrade: false,
      url: '',
      method: null,
      statusCode: 200,
      statusMessage: 'OK',
      client: [TLSSocket],
      _consuming: true,
      _dumped: false,
      req: [Circular *1],
      _eventsCount: 4,
      responseUrl: 'https://testnet.toncenter.com/api/v2/jsonRPC',
      redirects: [],
      Symbol(shapeMode): true,
      Symbol(kCapture): false,
      Symbol(kHeaders): [Object],
      Symbol(kHeadersCount): 28,
      Symbol(kTrailers): null,
      Symbol(kTrailersCount): 0
    },
    aborted: false,
    timeoutCb: [Function: emitRequestTimeout],
    upgradeOrConnect: false,
    parser: null,
    maxHeadersCount: null,
    reusedSocket: true,
    host: 'testnet.toncenter.com',
    protocol: 'https:',
    _redirectable: Writable {
      _events: [Object],
      _writableState: [WritableState],
      _maxListeners: undefined,
      _options: [Object],
      _ended: true,
      _ending: true,
      _redirectCount: 0,
      _redirects: [],
      _requestBodyLength: 1853,
      _requestBodyBuffers: [],
      _eventsCount: 3,
      _onNativeResponse: [Function (anonymous)],
      _headerFilter: /^(?:Authorization|Proxy-Authorization|Cookie)$/i,
      _currentRequest: [Circular *1],
      _currentUrl: 'https://testnet.toncenter.com/api/v2/jsonRPC',
      _timeout: null,
      Symbol(shapeMode): true,
      Symbol(kCapture): false
    },
    Symbol(shapeMode): false,
    Symbol(kCapture): false,
    Symbol(kBytesWritten): 0,
    Symbol(kNeedDrain): false,
    Symbol(corked): 0,
    Symbol(kChunkedBuffer): [],
    Symbol(kChunkedLength): 0,
    Symbol(kSocket): TLSSocket {
      _tlsOptions: [Object],
      _secureEstablished: true,
      _securePending: false,
      _newSessionPending: false,
      _controlReleased: true,
      secureConnecting: false,
      _SNICallback: null,
      servername: 'testnet.toncenter.com',
      alpnProtocol: false,
      authorized: true,
      authorizationError: null,
      encrypted: true,
      _events: [Object: null prototype],
      _eventsCount: 11,
      connecting: false,
      _hadError: false,
      _parent: null,
      _host: 'testnet.toncenter.com',
      _closeAfterHandlingError: false,
      _readableState: [ReadableState],
      _writableState: [WritableState],
      allowHalfOpen: false,
      _maxListeners: undefined,
      _sockname: null,
      _pendingData: null,
      _pendingEncoding: '',
      server: undefined,
      _server: null,
      ssl: null,
      _requestCert: true,
      _rejectUnauthorized: true,
      timeout: 60000,
      _httpMessage: [Circular *1],
      parser: null,
      autoSelectFamilyAttemptedAddresses: [Array],
      Symbol(alpncallback): null,
      Symbol(res): null,
      Symbol(verified): true,
      Symbol(pendingSession): null,
      Symbol(async_id_symbol): 158,
      Symbol(kHandle): null,
      Symbol(lastWriteQueueSize): 0,
      Symbol(timeout): Timeout {
        _idleTimeout: -1,
        _idlePrev: null,
        _idleNext: null,
        _idleStart: 1531,
        _onTimeout: null,
        _timerArgs: undefined,
        _repeat: null,
        _destroyed: true,
        Symbol(refed): false,
        Symbol(kHasPrimitive): false,
        Symbol(asyncId): 163,
        Symbol(triggerId): 159,
        Symbol(kAsyncContextFrame): undefined
      },
      Symbol(kBuffer): null,
      Symbol(kBufferCb): null,
      Symbol(kBufferGen): null,
      Symbol(shapeMode): true,
      Symbol(kCapture): false,
      Symbol(kSetNoDelay): true,
      Symbol(kSetKeepAlive): true,
      Symbol(kSetKeepAliveInitialDelay): 60,
      Symbol(kSetTOS): undefined,
      Symbol(kBytesRead): 9420,
      Symbol(kBytesWritten): 4694,
      Symbol(connect-options): [Object]
    },
    Symbol(kOutHeaders): [Object: null prototype] {
      accept: [Array],
      'content-type': [Array],
      'x-ton-client-version': [Array],
      'x-api-key': [Array],
      'user-agent': [Array],
      'content-length': [Array],
      'accept-encoding': [Array],
      host: [Array]
    },
    Symbol(errored): null,
    Symbol(kHighWaterMark): 16384,
    Symbol(kRejectNonStandardBodyWrites): false,
    Symbol(kPath): '/api/v2/jsonRPC',
    Symbol(kUniqueHeaders): null
  },
  cause: Error: aborted
      at TLSSocket.socketCloseListener (node:_http_client:553:19)
      at TLSSocket.emit (node:events:521:24)
      at node:net:350:12
      at TCP.done (node:internal/tls/wrap:674:7) {
    code: 'ECONNRESET'
  }
}
PS C:\Users\ProdAction\Project\NftWorking> ping toncenter.com

Обмен пакетами с toncenter.com [8.47.69.0] с 32 байтами данных:
Ответ от 8.47.69.0: число байт=32 время=75мс TTL=59
Ответ от 8.47.69.0: число байт=32 время=75мс TTL=59
Ответ от 8.47.69.0: число байт=32 время=74мс TTL=59
Ответ от 8.47.69.0: число байт=32 время=103мс TTL=59

Статистика Ping для 8.47.69.0:
    Пакетов: отправлено = 4, получено = 4, потеряно = 0
    (0% потерь)
Приблизительное время приема-передачи в мс:
    Минимальное = 74мсек, Максимальное = 103 мсек, Среднее = 81 мсек
PS C:\Users\ProdAction\Project\NftWorking> node deploy-getgems-code.mjs
🚀 Deploy NFT Collection with Getgems Code

═══════════════════════════════════════════════════════════════
📦 NFT Item code hash: 77194588ec1d50128c6e277c6c45109c91fbbcb3439bfb61fbb1d6b532f94211
📦 Collection code hash: 64bb2d4661b5f2dc1a83bf5cbbe09e92ac0b460a1b879a5519386fca4c348bca

🔑 Wallet: kQBycgJ7cxTLe4Y84HG6tOGQgf-284Es4zJzVJM8R2h1U6tq
💰 Balance: 21.597282407 TON

📍 Collection Address: kQALxwwQstJcmu3FpldnNCUHBMIC3aRt_kGCn8lKltH5bijN

🚀 Deploying collection...
   Seqno: 275
AxiosError: aborted
    at AxiosError.from (C:\Users\ProdAction\Project\NftWorking\node_modules\axios\dist\node\axios.cjs:874:24)
    at BrotliDecompress.handleStreamError (C:\Users\ProdAction\Project\NftWorking\node_modules\axios\dist\node\axios.cjs:3264:29)
    at BrotliDecompress.emit (node:events:521:24)
    at emitErrorNT (node:internal/streams/destroy:170:8)
    at emitErrorCloseNT (node:internal/streams/destroy:129:3)
    at process.processTicksAndRejections (node:internal/process/task_queues:90:21)
    at Axios.request (C:\Users\ProdAction\Project\NftWorking\node_modules\axios\dist\node\axios.cjs:4339:41)
    at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
    at async HttpApi.doCall (C:\Users\ProdAction\Project\NftWorking\node_modules\@ton\ton\dist\client\api\HttpApi.js:298:19)
    at async HttpApi.sendBoc (C:\Users\ProdAction\Project\NftWorking\node_modules\@ton\ton\dist\client\api\HttpApi.js:261:9)
    at async TonClient.sendFile (C:\Users\ProdAction\Project\NftWorking\node_modules\@ton\ton\dist\client\TonClient.js:189:9)
    at async Object.external (C:\Users\ProdAction\Project\NftWorking\node_modules\@ton\ton\dist\client\TonClient.js:427:13)
    at async WalletContractV4.send (C:\Users\ProdAction\Project\NftWorking\node_modules\@ton\ton\dist\wallets\v4\WalletContractV4.js:93:9)
    at async WalletContractV4.sendTransfer (C:\Users\ProdAction\Project\NftWorking\node_modules\@ton\ton\dist\wallets\v4\WalletContractV4.js:100:9)
    at async main (file:///C:/Users/ProdAction/Project/NftWorking/deploy-getgems-code.mjs:108:5) {
  isAxiosError: true,
  code: 'ECONNRESET',
  config: {
    transitional: {
      silentJSONParsing: true,
      forcedJSONParsing: true,
      clarifyTimeoutError: false,
      legacyInterceptorReqResOrdering: true
    },
    adapter: [ 'xhr', 'http', 'fetch' ],
    transformRequest: [ [Function: transformRequest] ],
    transformResponse: [ [Function: transformResponse] ],
    timeout: 60000,
    xsrfCookieName: 'XSRF-TOKEN',
    xsrfHeaderName: 'X-XSRF-TOKEN',
    maxContentLength: -1,
    maxBodyLength: -1,
    env: { FormData: [Function], Blob: [class Blob] },
    validateStatus: [Function: validateStatus],
    headers: Object [AxiosHeaders] {
      Accept: 'application/json, text/plain, */*',
      'Content-Type': 'application/json',
      'X-Ton-Client-Version': '16.2.4',
      'X-API-Key': '79ba252a7c39669ac43007b260590ba1ea8906b7c303e86f7ad79723a6d1793e',
      'User-Agent': 'axios/1.15.0',
      'Content-Length': '1853',
      'Accept-Encoding': 'gzip, compress, deflate, br'
    },
    method: 'post',
    url: 'https://testnet.toncenter.com/api/v2/jsonRPC',
    data: '{"id":"1","jsonrpc":"2.0","method":"sendBoc","params":{"boc":"te6cckECJgEABS0AAeGIAOTkBPbmKZb3DHnA43VpwyED/23nAlnGZOapJniO0OqmB3Z9SArojntFXzIi39yiZyRd4ocZj7vIaRYC9Izbm8xkXXXl28t7+p7xiN5OUUX4uVNR1qs1TFnMeq2axIPQQEFNTRi7UIEawAAACJgABAECaWIABeOGCFlpLk124tMrs5oSg4JhAW7SNv8gwU/kpUto/LcgL68IAAAAAAAAAAAAAAAAAAIyAhYBFP8A9KQT9LzyyAsDAgFiBA8CAs0FCgTn0QY4BIrfAA6GmBgLjYSK3wfSAYAOmP6Z/2omh9IGmf6mpqGEEINJ6cqClAXUcUG6+CgOhBCFRlgFa4QAhkZYKoAueLEn0BCmW1CeWP5Z+A54tkwCB9gHAbKLnjgvlwyJLgAPGBEuABcYES4AHxgRgZgeACQGBwgJAGA1AtM/UxO78uGSUxO6AfoA1DAoEDRZ8AaOEgGkQ0PIUAXPFhPLP8zMzMntVJJfBeIApjVwA9QwjjeAQPSWb6UgjikGpCCBAPq+k/LBj96BAZMhoFMlu/L0AvoA1DAiVEsw8AYjupMCpALeBJJsIeKz5jAyUERDE8hQBc8WE8s/zMzMye1UACwyNAH6QDBBRMhQBc8WE8s/zMzMye1UADyOFdTUMBA0QTDIUAXPFhPLP8zMzMntVOBfBIQP8vACASALDgIBIAwNAC0AcjLP/gozxbJcCDIywET9AD0AMsAyYAAbPkAdMjLAhLKB8v/ydCAAPUWvAEcCHwBXeAGMjLBVjPFlAE+gITy2sSzMzJcfsAgCASAQFQIBIBESAEO4tdMe1E0PpA0z/U1NQwECRfBNDUMdQw0HHIywcBzxbMyYAgEgExQAL7Xa/aiaH0gaZ/qamoYNiDoaYfph/0gGEAAttPR9qJofSBpn+pqahgKL4J4AjgA+ALAAJbyC32omh9IGmf6mpqGC3oahgsQDU4AOTkBPbmKZb3DHnA43VpwyED/23nAlnGZOapJniO0OqmAAAAAAAAAAEBcYJQBsAWh0dHBzOi8vbmFodXkub25saW5lL25mdC9vZy9qc29uL2NvbGxlY3Rpb24uanNvbj92PTMxART/APSkE/S88sgLGQIBYhokAgLOGyECASAcIALbDIhxwCSXwPg0NMDAXGwkl8D4PpA+kAx+gAxcdch+gAx+gAw8AIEs44UMGwiNFIyxwXy4ZUB+kDUMBAj8APgBtMf0z+CEF/MPRRSMLqOiTIQN14yQBPbPOAwNDQ1NYIQL8smohK64wJfBIQP8vCAdHwH2UTXHBfLhkfpAIfAB+kDSADH6AIIK+vCAG6EhlFMVoKHeItcLAcMAIJIGoZE24iDC//LhkiGOPoIQBRONkchQCc8WUAvPFnEkSRRURqBwgBDIywVQB88WUAX6AhXLahLLH8s/Im6zlFjPFwGRMuIByQH7ABBHlBAqN1viHgCCAo41JvABghDVMnbbEDdEAG1xcIAQyMsFUAfPFlAF+gIVy2oSyx/LPyJus5RYzxcBkTLiAckB+wCTMDI04lUC8AMAcnCCEIt3FzUFyMv/UATPFhAkgEBwgBDIywVQB88WUAX6AhXLahLLH8s/Im6zlFjPFwGRMuIByQH7AAARPpEMHC68uFNgAgEgIiMAOztRNDTP/pAINdJwgCafwH6QNQwECQQI+AwcFltbYAAdAPIyz9YzxYBzxbMye1UgAAmhH5/gBQBLADID6IAOTkBPbmKZb3DHnA43VpwyED/23nAlnGZOapJniO0OqnBmxHp3"}}',
    allowAbsoluteUrls: true
  },
  request: <ref *1> ClientRequest {
    _events: [Object: null prototype] {
      abort: [Function (anonymous)],
      aborted: [Function (anonymous)],
      connect: [Function (anonymous)],
      error: [Function (anonymous)],
      socket: [Function (anonymous)],
      timeout: [Function (anonymous)],
      finish: [Function: requestOnFinish]
    },
    _eventsCount: 7,
    _maxListeners: undefined,
    outputData: [],
    outputSize: 0,
    writable: true,
    destroyed: true,
    _last: false,
    chunkedEncoding: false,
    shouldKeepAlive: true,
    maxRequestsOnConnectionReached: false,
    _defaultKeepAlive: true,
    useChunkedEncodingByDefault: true,
    sendDate: false,
    _removedConnection: false,
    _removedContLen: false,
    _removedTE: false,
    strictContentLength: false,
    _contentLength: 1853,
    _hasBody: true,
    _trailer: '',
    finished: true,
    _headerSent: true,
    _closed: true,
    _header: 'POST /api/v2/jsonRPC HTTP/1.1\r\n' +
      'Accept: application/json, text/plain, */*\r\n' +
      'Content-Type: application/json\r\n' +
      'X-Ton-Client-Version: 16.2.4\r\n' +
      'X-API-Key: 79ba252a7c39669ac43007b260590ba1ea8906b7c303e86f7ad79723a6d1793e\r\n' +
      'User-Agent: axios/1.15.0\r\n' +
      'Content-Length: 1853\r\n' +
      'Accept-Encoding: gzip, compress, deflate, br\r\n' +
      'Host: testnet.toncenter.com\r\n' +
      'Connection: keep-alive\r\n' +
      '\r\n',
    _keepAliveTimeout: 0,
    _onPendingData: [Function: nop],
    agent: Agent {
      _events: [Object: null prototype],
      _eventsCount: 2,
      _maxListeners: undefined,
      options: [Object: null prototype],
      defaultPort: 443,
      protocol: 'https:',
      requests: [Object: null prototype] {},
      sockets: [Object: null prototype] {},
      freeSockets: [Object: null prototype] {},
      keepAliveMsecs: 1000,
      keepAlive: true,
      maxSockets: Infinity,
      maxFreeSockets: 256,
      scheduling: 'lifo',
      maxTotalSockets: Infinity,
      totalSocketCount: 0,
      agentKeepAliveTimeoutBuffer: 1000,
      maxCachedSessions: 100,
      _sessionCache: [Object],
      Symbol(shapeMode): false,
      Symbol(kCapture): false
    },
    socketPath: undefined,
    method: 'POST',
    maxHeaderSize: undefined,
    insecureHTTPParser: undefined,
    joinDuplicateHeaders: undefined,
    _ended: false,
    res: IncomingMessage {
      _events: [Object],
      _readableState: [ReadableState],
      _maxListeners: undefined,
      socket: [TLSSocket],
      httpVersionMajor: 1,
      httpVersionMinor: 1,
      httpVersion: '1.1',
      complete: false,
      rawHeaders: [Array],
      rawTrailers: [],
      joinDuplicateHeaders: undefined,
      aborted: true,
      upgrade: false,
      url: '',
      method: null,
      statusCode: 200,
      statusMessage: 'OK',
      client: [TLSSocket],
      _consuming: true,
      _dumped: false,
      req: [Circular *1],
      _eventsCount: 4,
      responseUrl: 'https://testnet.toncenter.com/api/v2/jsonRPC',
      redirects: [],
      Symbol(shapeMode): true,
      Symbol(kCapture): false,
      Symbol(kHeaders): [Object],
      Symbol(kHeadersCount): 28,
      Symbol(kTrailers): null,
      Symbol(kTrailersCount): 0
    },
    aborted: false,
    timeoutCb: [Function: emitRequestTimeout],
    upgradeOrConnect: false,
    parser: null,
    maxHeadersCount: null,
    reusedSocket: true,
    host: 'testnet.toncenter.com',
    protocol: 'https:',
    _redirectable: Writable {
      _events: [Object],
      _writableState: [WritableState],
      _maxListeners: undefined,
      _options: [Object],
      _ended: true,
      _ending: true,
      _redirectCount: 0,
      _redirects: [],
      _requestBodyLength: 1853,
      _requestBodyBuffers: [],
      _eventsCount: 3,
      _onNativeResponse: [Function (anonymous)],
      _headerFilter: /^(?:Authorization|Proxy-Authorization|Cookie)$/i,
      _currentRequest: [Circular *1],
      _currentUrl: 'https://testnet.toncenter.com/api/v2/jsonRPC',
      _timeout: null,
      Symbol(shapeMode): true,
      Symbol(kCapture): false
    },
    Symbol(shapeMode): false,
    Symbol(kCapture): false,
    Symbol(kBytesWritten): 0,
    Symbol(kNeedDrain): false,
    Symbol(corked): 0,
    Symbol(kChunkedBuffer): [],
    Symbol(kChunkedLength): 0,
    Symbol(kSocket): TLSSocket {
      _tlsOptions: [Object],
      _secureEstablished: true,
      _securePending: false,
      _newSessionPending: false,
      _controlReleased: true,
      secureConnecting: false,
      _SNICallback: null,
      servername: 'testnet.toncenter.com',
      alpnProtocol: false,
      authorized: true,
      authorizationError: null,
      encrypted: true,
      _events: [Object: null prototype],
      _eventsCount: 11,
      connecting: false,
      _hadError: false,
      _parent: null,
      _host: 'testnet.toncenter.com',
      _closeAfterHandlingError: false,
      _readableState: [ReadableState],
      _writableState: [WritableState],
      allowHalfOpen: false,
      _maxListeners: undefined,
      _sockname: null,
      _pendingData: null,
      _pendingEncoding: '',
      server: undefined,
      _server: null,
      ssl: null,
      _requestCert: true,
      _rejectUnauthorized: true,
      timeout: 60000,
      _httpMessage: [Circular *1],
      parser: null,
      autoSelectFamilyAttemptedAddresses: [Array],
      Symbol(alpncallback): null,
      Symbol(res): null,
      Symbol(verified): true,
      Symbol(pendingSession): null,
      Symbol(async_id_symbol): 158,
      Symbol(kHandle): null,
      Symbol(lastWriteQueueSize): 0,
      Symbol(timeout): Timeout {
        _idleTimeout: -1,
        _idlePrev: null,
        _idleNext: null,
        _idleStart: 14939,
        _onTimeout: null,
        _timerArgs: undefined,
        _repeat: null,
        _destroyed: true,
        Symbol(refed): false,
        Symbol(kHasPrimitive): false,
        Symbol(asyncId): 163,
        Symbol(triggerId): 159,
        Symbol(kAsyncContextFrame): undefined
      },
      Symbol(kBuffer): null,
      Symbol(kBufferCb): null,
      Symbol(kBufferGen): null,
      Symbol(shapeMode): true,
      Symbol(kCapture): false,
      Symbol(kSetNoDelay): true,
      Symbol(kSetKeepAlive): true,
      Symbol(kSetKeepAliveInitialDelay): 60,
      Symbol(kSetTOS): undefined,
      Symbol(kBytesRead): 9446,
      Symbol(kBytesWritten): 4694,
      Symbol(connect-options): [Object]
    },
    Symbol(kOutHeaders): [Object: null prototype] {
      accept: [Array],
      'content-type': [Array],
      'x-ton-client-version': [Array],
      'x-api-key': [Array],
      'user-agent': [Array],
      'content-length': [Array],
      'accept-encoding': [Array],
      host: [Array]
    },
    Symbol(errored): null,
    Symbol(kHighWaterMark): 16384,
    Symbol(kRejectNonStandardBodyWrites): false,
    Symbol(kPath): '/api/v2/jsonRPC',
    Symbol(kUniqueHeaders): null
  },
  cause: Error: aborted
      at TLSSocket.socketCloseListener (node:_http_client:553:19)
      at TLSSocket.emit (node:events:521:24)
      at node:net:350:12
      at TCP.done (node:internal/tls/wrap:674:7) {
    code: 'ECONNRESET'
  }
}
PS C:\Users\ProdAction\Project\NftWorking> ping testnet.toncenter.com

Обмен пакетами с testnet.toncenter.com [8.47.69.0] с 32 байтами данных:
Ответ от 8.47.69.0: число байт=32 время=74мс TTL=59
Ответ от 8.47.69.0: число байт=32 время=117мс TTL=59
Ответ от 8.47.69.0: число байт=32 время=76мс TTL=59
Ответ от 8.47.69.0: число байт=32 время=149мс TTL=59

Статистика Ping для 8.47.69.0:
    Пакетов: отправлено = 4, получено = 4, потеряно = 0
    (0% потерь)
Приблизительное время приема-передачи в мс:
    Минимальное = 74мсек, Максимальное = 149 мсек, Среднее = 104 мсек
    