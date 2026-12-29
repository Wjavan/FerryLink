// ==UserScript==
// @name              FerryLink
// @namespace         https://github.com/Wjavan/FerryLink
// @version           1.7.5
// @author            Wjavan
// @description       支持百度/阿里/天翼/迅雷/夸克/移动/城通/光鸭网盘直链下载。支持 HTTP/JSON-RPC/cURL，推送至 IDM/XDM/XDown/Aria2/BitComet/MDM/Motrix/终端。基于油小猴(youxiaohou.com)的网盘直链下载助手修改。
// @copyright         © 2026 Wjavan
// @license           GPL-3.0-or-later
// @compatible        Chrome
// @compatible        Edge
// @compatible        Firefox
// @homepage          https://github.com/Wjavan/FerryLink
// @website           https://github.com/Wjavan/FerryLink
// @source            https://github.com/Wjavan/FerryLink
// @supportURL        https://github.com/Wjavan/FerryLink/issues
// @icon              data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiZyIgeDE9IjAiIHkxPSIwIiB4Mj0iMC4yNSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzFFNUFBMCIvPjxzdG9wIG9mZnNldD0iMC41NSIgc3RvcC1jb2xvcj0iIzEyM0M3MiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzBBMjM0NCIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJodWxsIiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjRkZCNjNGIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRTg3NjBGIi8+PC9saW5lYXJHcmFkaWVudD48Y2xpcFBhdGggaWQ9InNxdWlyY2xlIj48cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgcng9IjExNiIvPjwvY2xpcFBhdGg+PC9kZWZzPjxnIGNsaXAtcGF0aD0idXJsKCNzcXVpcmNsZSkiPjxyZWN0IHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiBmaWxsPSJ1cmwoI2JnKSIvPjxwYXRoIGQ9Ik0wLDQzNCBDIDY4LDQwOCAxMjQsNDA4IDE4MCw0MzQgQyAyMzYsNDYwIDI5Miw0NjAgMzQ4LDQzNCBDIDQwNCw0MDggNDYwLDQwOCA1MTIsNDM0IEw1MTIsNTEyIEwwLDUxMiBaIgogICAgICAgICAgZmlsbD0iIzFGNUU5QyIvPjxwYXRoIGQ9Ik0wLDQ3MiBDIDc2LDQ0NiAxMzIsNDQ2IDE4OCw0NzIgQyAyNDQsNDk4IDMwMCw0OTggMzU2LDQ3MiBDIDQxMiw0NDYgNDY4LDQ0NiA1MTIsNDcyIEw1MTIsNTEyIEwwLDUxMiBaIgogICAgICAgICAgZmlsbD0iIzNCOENEMCIvPjxyZWN0IHg9IjIzNiIgeT0iNjAiIHdpZHRoPSI0NCIgaGVpZ2h0PSIxNzAiIHJ4PSIxMCIgZmlsbD0iI0ZGRkZGRiIvPjxwYXRoIGQ9Ik0xNjIsMjI2IEwzNTAsMjI2IEwyNTYsMzIwIFoiIGZpbGw9IiNGRkZGRkYiLz48cmVjdCB4PSIyMTgiIHk9IjMzMiIgd2lkdGg9Ijc2IiBoZWlnaHQ9IjQwIiByeD0iMTIiIGZpbGw9IiNGRkZGRkYiLz48cmVjdCB4PSIyMzYiIHk9IjM0NCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjExIiByeD0iNSIgZmlsbD0iIzdGQjNFMCIvPjxwYXRoIGQ9Ik0xNjIsMzc4IEwzNTAsMzc4IFEzNjAsMzc4IDM1NywzODcgTDM0MCw0MTAgUTMzNiw0MTYgMzI4LDQxNiBMMTg0LDQxNiBRMTc2LDQxNiAxNzIsNDEwIEwxNTUsMzg3IFExNTIsMzc4IDE2MiwzNzggWiIKICAgICAgICAgIGZpbGw9InVybCgjaHVsbCkiLz48cmVjdCB4PSIxNDkiIHk9IjM2NiIgd2lkdGg9IjIxNCIgaGVpZ2h0PSIxMiIgcng9IjYiIGZpbGw9IiNGRkZGRkYiLz48L2c+PC9zdmc+
// @match             *://pan.baidu.com/disk/home*
// @match             *://yun.baidu.com/disk/home*
// @match             *://pan.baidu.com/disk/main*
// @match             *://yun.baidu.com/disk/main*
// @match             https://pan.baidu.com/s/*
// @match             *://openapi.baidu.com/oauth/*
// @match             *://www.aliyundrive.com/drive*
// @match             *://www.alipan.com/drive*
// @match             *://cloud.189.cn/web/*
// @match             *://pan.xunlei.com/*
// @match             *://pan.quark.cn/*
// @match             *://yun.139.com/*
// @match             *://caiyun.139.com/*
// @match             *://*.ctfile.com/*
// @match             *://*.ctfile.net/*
// @match             *://*.ctfile.cn/*
// @match             *://*.545c.com/*
// @match             *://www.guangyapan.com/*
// @noframes
// @run-at            document-start
// @require           https://registry.npmmirror.com/jquery/3.7.0/files/dist/jquery.min.js
// @require           https://registry.npmmirror.com/sweetalert2/10.16.6/files/dist/sweetalert2.all.min.js
// @require           https://registry.npmmirror.com/js-md5/0.7.3/files/build/md5.min.js
// @connect           *
// @connect           localhost
// @connect           127.0.0.1
// @connect           baidu.com
// @connect           baidupcs.com
// @connect           jomodns.com
// @connect           aliyundrive.com
// @connect           aliyundrive.net
// @connect           alipan.com
// @connect           aliyundrive.cloud
// @connect           189.cn
// @connect           xunlei.com
// @connect           quark.cn
// @connect           yun.139.com
// @connect           caiyun.139.com
// @connect           ctfile.com
// @connect           tv002.com
// @connect           ctcontents.com
// @connect           guangyapan.com
// @connect           guangyacdn.com
// @grant             GM_xmlhttpRequest
// @grant             GM_setClipboard
// @grant             GM_setValue
// @grant             GM_getValue
// @grant             GM_deleteValue
// @grant             GM_registerMenuCommand
// @grant             GM_cookie
// @grant             GM_openInTab
// @grant             window.close
// @updateURL         https://update.greasyfork.org/scripts/595544/FerryLink.meta.js
// @downloadURL       https://update.greasyfork.org/scripts/595544/FerryLink.user.js
// ==/UserScript==
(function () {
    'use strict';
    // 依赖库加载失败会导致脚本中断，先检测缺失项
    if (typeof $ === 'undefined' || typeof Swal === 'undefined' || typeof md5 === 'undefined') {
        const missing = [typeof $ === 'undefined' ? 'jQuery' : null,
                         typeof Swal === 'undefined' ? 'SweetAlert2' : null,
                         typeof md5 === 'undefined' ? 'js-md5' : null]
                         .filter(Boolean).join('、');
        const showMissing = () => {
            const root = document.documentElement;
            if (!root) return;
            root.appendChild(Object.assign(document.createElement('div'), {
                textContent: 'FerryLink 依赖加载失败（缺少 ' + missing + '）。请检查网络与脚本管理器后刷新页面。',
                style: 'position:fixed;top:0;left:0;right:0;z-index:2147483647;background:#cc3235;color:#fff;padding:8px 12px;font:13px/1.5 sans-serif;text-align:center'
            }));
        };
        if (document.documentElement) showMissing();
        else document.addEventListener('DOMContentLoaded', showMissing, { once: true });
        return;
    }
    // 列表参数仅页面可知，记录其发出的请求
    const driveHdrs = {};          // 城通给的下载地址常配一组头，按 URL 存
    const BTN_ICON = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M9 3v9"></path><path d="M5 8l4 4 4-4"></path><path d="M3 12v3a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-3"></path></svg>';
    const ROW_BUTTON = '<div class="ctfile-button ctfile-button-peer fl-button" title="下载助手">' + BTN_ICON + '下载助手</div>';
    const driveTrace = { url: '', body: '' };
    if (/drive\.ctfile\.com/.test(location.host)) {
        const pageWin = (typeof unsafeWindow !== 'undefined' && unsafeWindow) ? unsafeWindow : window;
        try {
            const of = pageWin.fetch;
            pageWin.fetch = function (u, o) {
                try {
                    const url = typeof u === 'string' ? u : ((u && u.url) || '');
                    if (/\/v4\/file\/browse\/list/.test(url) && o && o.body) { driveTrace.url = url; driveTrace.body = String(o.body); }
                } catch (e) { }
                return of.apply(this, arguments);
            };
        } catch (e) { }
        try {
            const X = pageWin.XMLHttpRequest.prototype;
            const ox = X.open, os = X.send;
            X.open = function (m, u) {
                this.__flUrl = u;
                return ox.apply(this, arguments);
            };
            X.send = function (b) {
                try {
                    if (b && /\/v4\/file\/browse\/list/.test(String(this.__flUrl))) { driveTrace.url = this.__flUrl; driveTrace.body = String(b); }
                } catch (e) { }
                return os.apply(this, arguments);
            };
        } catch (e) { }
    }
    let pageNum = '', selectedFiles = [], panInfo = {}, color = '',
        doc = $(document);

    const MARK_OK = '<span class="fl-mark ok">✓</span>';
    const MARK_NO = '<span class="fl-mark no">✗</span>';
    let downloadState = { downloader: '', protocol: '' };

    const DOWNLOADERS = [
        { id: 'browser',  name: '浏览器'   },
        { id: 'idm',      name: 'IDM'      },
        { id: 'xdm',      name: 'XDM'      },
        { id: 'aria2',    name: 'Aria2'    },
        { id: 'fluxdown', name: 'FluxDown' },
        { id: 'motrix',   name: 'Motrix'   },
        { id: 'mdm',      name: 'MDM'      },
        { id: 'xdown',    name: 'XDown'    },
        { id: 'bitcomet', name: 'BitComet' },
        { id: 'term',     name: '终端'     },
    ];

    // act：nav 隐藏 iframe，push 推送至本机接口，copy 复制
    // id 为分派键，改名会导致执行器失效，请勿修改
    //   http   HTTP 直链       直链下载
    //   idm    本地 HTTP API   IDM 内置接口 1001
    //   xdm    本地 HTTP API   XDM 本机接口
    //   transcode 转码        备用视频链路，直链不可用或过慢时可选
    //   rpc    JSON-RPC        Aria2/MDM/Motrix/FluxDown 的 JSON-RPC 接口
    //   curl   cURL            命令行
    //   aria2c Aria2c          命令行
    //   bc     BC              bc:// 调起本机客户端
    //   bc-rpc BC-RPC          BitComet 远程下载
    // 链上声明的文件大小
    const RE_SIZE_F = /[?&]f=(\d+)/;
    const PROTOCOLS = {
        browser:  [{ id: 'http',   name: 'HTTP 直链',     group: 'link', act: 'nav'  },
                   { id: 'transcode', name: '转码',      group: 'link', act: 'nav'  },
                   { id: 'seg',    name: '多链下载',    group: 'link', act: 'nav'  }],
        idm:      [{ id: 'idm',    name: '本地 HTTP API', group: 'api',  act: 'push' }],
        xdm:      [{ id: 'xdm',    name: '本地 HTTP API', group: 'api',  act: 'push' }],
        aria2:    [{ id: 'aria2c', name: 'Aria2c',         group: 'cli',  act: 'copy' },
                   { id: 'rpc',    name: 'JSON-RPC',      group: 'api',  act: 'push' }],
        fluxdown:[{ id: 'rpc',    name: 'JSON-RPC',      group: 'api',  act: 'push' }],
        motrix:   [{ id: 'aria2c', name: 'Aria2c',         group: 'cli',  act: 'copy' },
                   { id: 'rpc',    name: 'JSON-RPC',      group: 'api',  act: 'push' }],
        xdown:    [{ id: 'http',   name: 'HTTP 直链',     group: 'link', act: 'copy', btn: '复制命令' }],
        bitcomet: [{ id: 'bc',     name: 'BC',           group: 'uri',  act: 'copy', btn: '复制命令' },
                   { id: 'bc-rpc', name: 'BC-RPC',       group: 'api',  act: 'push' }],
        term:     [{ id: 'curl',   name: 'cURL',          group: 'cli',  act: 'copy' },
                   { id: 'aria2c', name: 'Aria2c',        group: 'cli',  act: 'copy' }],
    };
    PROTOCOLS.mdm = [{ id: 'rpc', name: 'JSON-RPC', group: 'api', act: 'push' }];

    // 四类：直接 GET、推送至本机接口、生成命令行、调用 URI
    const PROTO_GROUPS = [
        { id: 'link', label: '直链下载' },
        { id: 'api',  label: 'HTTP 接口推送' },
        { id: 'cli',  label: '命令行' },
        { id: 'uri',  label: 'URI 协议' },
    ];
    const PROTO_TITLES = {
        http:   '浏览器直接请求直链下载',
        transcode: '备用视频链路；直链不可用或过慢时可选',
        idm:    '通过 IDM 本地 HTTP 接口（127.0.0.1:1001）推送任务，需 IDM 已启动且浏览器扩展已注册 client',
        xdm:    '推送至 XDM 本机接口（127.0.0.1:8597），无需浏览器扩展，未运行时自动调起',
        rpc:    '通过 Aria2/Motrix/MDM/FluxDown 的 JSON-RPC 接口推送任务，需已在客户端开启 RPC',
        curl:   '生成 curl 命令行，适合 Linux/macOS 终端',
        aria2c: '生成 aria2c 命令行，适合终端或脚本',
        bc:     '复制 bc:// 地址：粘贴到 BitComet「文件→打开 URL」或地址栏即可调起客户端下载；无需配置端口，需本机已安装 BitComet',
        'bc-rpc': '点击开始下载后先探测 BitComet 远程下载：可用则直接推送（无浏览器弹框）；不可用则自动改用 bc:// 调起本机 BitComet 客户端',
        seg:    '多路并发分段取回再合并存盘，单连接被限速时能叠加带宽；节点过慢会自动停手',
    };
    const PROTO_ORDER = ['http', 'transcode', 'seg', 'idm', 'xdm', 'rpc', 'curl', 'aria2c', 'bc', 'bc-rpc'];
    const ALL_PROTOCOLS = PROTO_GROUPS.map(g => {
        const seen = {};
        Object.keys(PROTOCOLS).forEach(dl => PROTOCOLS[dl].forEach(p => {
            if (p.group === g.id && !seen[p.id]) seen[p.id] = p;
        }));
        return { label: g.label, items: PROTO_ORDER.filter(id => seen[id]).map(id => seen[id]) };
    });

    let watched = {};
    const terminalType = {
        wc: "Windows CMD",
        wp: "Windows PowerShell",
        lt: "Linux 终端",
        ls: "Linux Shell",
        mt: "MacOS 终端",
    };
    let toast = Swal.mixin({
        toast: true,
        position: 'top',
        showConfirmButton: false,
        timer: 3500,
        timerProgressBar: false,
        didOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer);
            toast.addEventListener('mouseleave', Swal.resumeTimer);
        }
    });
    const message = {
        success: (text) => {
            return toast.fire({titleText: text, icon: 'success'});
        },
        error: (text) => {
            return toast.fire({titleText: text, icon: 'error'});
        },
        warning: (text) => {
            return toast.fire({titleText: text, icon: 'warning'});
        },
        info: (text) => {
            return toast.fire({titleText: text, icon: 'info'});
        },
        question: (text) => {
            return toast.fire({titleText: text, icon: 'question'});
        }
    };
    const LEGACY_LOCAL_KEYS = ['baiduyunPlugin_BDUSS', 'accessToken'];
    // 有固定选项的设置：默认值和可选值只写这一处
    const SETTING_CHOICES = {
        setting_theme_mode: {
            value: 'light',
            list: ['light', 'dark'],
            text: { light: '浅色', dark: '深色' },
        },
        setting_terminal_type: {
            value: () => (/Mac/i.test(navigator.platform) ? 'mt' : /Win/i.test(navigator.platform) ? 'wc' : 'lt'),
            list: Object.keys(terminalType),
            text: terminalType,
        },
        setting_theme_color: {
            value: '#09AAFF',
            list: ['#09AAFF', '#cc3235', '#526efa', '#518c17', '#ed944b', '#f969a5', '#bca280'],
        },
        setting_idm_rpc: {
            value: [{ id: '1', default: true }],
        },
    };
    let base = {
        getCookie(name) {
            let cname = name + "=";
            let ca = document.cookie.split(';');
            for (let i = 0; i < ca.length; i++) {
                let c = ca[i].trim();
                if (c.indexOf(cname) == 0) return c.substring(cname.length, c.length);
            }
            return "";
        },
        isType(obj) {
            return Object.prototype.toString.call(obj).replace(/^\[object (.+)\]$/, '$1').toLowerCase();
        },
        getValue(name) {
            return GM_getValue(name);
        },
        // 选项无效时采用默认值，不修改存储
        settingChoice(key) {
            const spec = SETTING_CHOICES[key];
            const raw = base.getValue(key);
            if (!spec) return raw;
            if (spec.list) {
                const s = String(raw == null ? '' : raw).toLowerCase();
                const hit = spec.list.find(v => v.toLowerCase() === s);
                return hit || base.settingChoiceDefault(key);
            }
            // 数组型设置目前仅有 IDM 编号，id 仅接受正整数
            const ok = Array.isArray(raw) && raw.length > 0 && raw.every(i => i && typeof i === 'object' && base._idmIdNorm(i.id) !== '');
            // 旧值可能含空格、前导零或为数字型，取用时统一规范为字符串
            return ok ? raw.map(i => ({ ...i, id: base._idmIdNorm(i.id) })) : base.settingChoiceDefault(key);
        },
        settingChoiceLabel(key) {
            const v = base.settingChoice(key);
            const spec = SETTING_CHOICES[key];
            return (spec && spec.text && spec.text[v]) || v;
        },
        settingChoiceDefault(key) {
            const f = SETTING_CHOICES[key].value;
            if (typeof f === 'function') return f();
            return Array.isArray(f) ? f.map(i => ({ ...i })) : f;
        },
        setValue(name, value) {
            GM_setValue(name, value);
        },
        deleteValue(name) {
            GM_deleteValue(name);
        },
        getStorage(key) {
            let v = null;
            if (key === 'token' || !LEGACY_LOCAL_KEYS.includes(key)) {
                try { v = localStorage.getItem(key); } catch (e) { /* storage unavailable */ }
            }
            if (v === null || v === undefined) v = GM_getValue(key, null);
            if ((v === null || v === undefined) && LEGACY_LOCAL_KEYS.includes(key)) {
                let legacy = null;
                try { legacy = localStorage.getItem(key); } catch (e) { /* storage unavailable */ }
                if (legacy !== null && legacy !== undefined) {
                    GM_setValue(key, legacy);
                    v = legacy;
                    // 仅删除迁移前的旧值，站点已写入新值则保留
                    try { if (localStorage.getItem(key) === legacy) localStorage.removeItem(key); } catch (e) { /* storage unavailable */ }
                }
            }
            try {
                return JSON.parse(v);
            } catch (e) {
                return v;
            }
        },
        async refreshAliToken(tk) {
            if (!tk || !tk.refresh_token) return tk;
            const now = Date.now();
            const exp = tk.expire_time ? Date.parse(tk.expire_time) : 0;
            if (!exp || exp - now > 60000) return tk;
            try {
                const res = await base.post(
                    'https://api.aliyundrive.com/v2/account/token',
                    { grant_type: 'refresh_token', refresh_token: tk.refresh_token },
                    { 'content-type': 'application/json;charset=utf-8' }
                );
                // 秒数会被解析为年份，超过一天按 2 小时处理
                let expAt = Date.parse(res.expire_time || '');
                if (!(expAt > now && expAt < now + 86400000)) expAt = now + 7200000;
                const merged = Object.assign({}, tk, {
                    access_token: res.access_token,
                    refresh_token: res.refresh_token || tk.refresh_token,
                    token_type: res.token_type || tk.token_type || 'Bearer',
                    expire_time: new Date(expAt).toISOString()
                });
                base.setStorage('token', merged);
                return merged;
            } catch (e) {
                return tk;
            }
        },
        setStorage(key, value) {
            let payload = value;
            if (this.isType(value) === 'object' || this.isType(value) === 'array') {
                payload = JSON.stringify(value);
            }
            if (key === 'token') {
                try { localStorage.setItem(key, payload); } catch (e) { /* storage unavailable */ }
            }
            return GM_setValue(key, payload);
        },
        migrate() {
            const MARK = 'ferrylink_migrated_version';
            // 各动作均幂等，每次启动执行一次；标记仅用于确认脚本已运行
            try {
                // 前两项为上游脚本遗留键名，直接删除；后两项属本脚本命名空间，连同 localStorage 副本一并清理
                ['shareToken', 'share_token'].forEach((k) => {
                    try { GM_deleteValue(k); } catch (e) {}
                });
                ['ferrylink_last_downloader', 'ferrylink_last_protocol'].forEach((k) => {
                    try { GM_deleteValue(k); localStorage.removeItem(k); } catch (e) {}
                });
                LEGACY_LOCAL_KEYS.forEach((k) => {
                    // 迁移与清理均在 getStorage 内完成，仅删除由本脚本迁移的旧值
                    try { base.getStorage(k); } catch (e) {}
                });
                if (GM_getValue(MARK, '') === '') GM_setValue(MARK, '1');
            } catch (e) { /* never block startup */ }
        },
        setClipboard(text) {
            GM_setClipboard(text, 'text');
        },
        e(str) {
                        return btoa(Array.from(new TextEncoder().encode(str), c => String.fromCharCode(c)).join(''));
                    },
        getExtension(name) {
            let s = String(name == null ? '' : name);
            let m = /\.([A-Za-z0-9_]{1,16})$/.exec(s);
            if (!m || s.length === m[0].length) return '';   // 只有点没有主名的不算
            return m[1].toUpperCase();
        },
        sizeFormat(value) {
            if (value === +value) {
                if (!(value >= 1)) return '0B';                 // 小于 1 字节时 log 为负，单位下标算出 undefined
                let unit = ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
                let index = Math.floor(Math.log(value) / Math.log(1024));
                let size = value / Math.pow(1024, index);
                size = size.toFixed(1);
                return size + unit[index];
            }
            return '';
        },

        esc(str) {
            return String(str ?? '').replace(/[&<>"']/g, c => ({
                '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
            }[c]));
        },
        fixFilename(name) {
            return String(name || '').replace(/[!?&|`"'*\/:<>\\$;(){}\n\r\x00-\x1F\x7F]/g, '_');
        },
        validRpcDomain(domain) {
            const d = String(domain || '').trim();
            if (!d) return false;
            if (d === 'localhost' || d === '::1' || d === '[::1]') return true;
            let host = d;
            try {
                host = new URL(d.includes('://') ? d : 'http://' + d).hostname;
            } catch (e) { return false; }
            if (host === 'localhost' || host === '::1') return true;
            return /^((127|10)\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|169\.254\.\d{1,3}\.\d{1,3})$/.test(host)
                || /^172\.(1[6-9]|2[0-9]|3[01])\.\d{1,3}\.\d{1,3}$/.test(host)
                || /^100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.\d{1,3}\.\d{1,3}$/.test(host);
        },
        validRemoteHost(domain) {
            const d = String(domain || '').trim();
            // 远程地址仅允许包含协议和主机
            if (!/^https?:\/\/(?:\[[0-9A-Fa-f:.]+\]|[^\s:/?#@\\]+)$/i.test(d)) return false;
            try { return !!new URL(d).hostname; } catch (e) { return false; }
        },
        // 端口与路径须单独校验，否则 `@` 会将 host 替换为其他地址
        localPartError(port, path) {
            const pn = String(port == null ? '' : port);                 // 不 trim：带空格拼进去就是坏 URL
            if (!/^\d{1,5}$/.test(pn) || +pn < 1 || +pn > 65535) return '端口应为 1-65535 的数字';
            const p = String(path == null ? '' : path);
            if (!/^\/[^@\s]*(?:\?[^@\s]*)?$/.test(p)) return '路径应以 / 开头，且不含 @ 和空格';
            return '';
        },
        _protocolsFor(id) {
            return PROTOCOLS[id] || [];
        },
        _isXunleiShare() {
            return pageNum === 'share' && /xunlei\.com/.test(location.host);
        },
        // ── 默认下载器：保存一组选择，打开面板即可使用 ──────────────────
        defaultSelection() {
            const s = base._siteKey();
            const dl = base.getValue(`setting_default_downloader_${s}`) || '';
            const proto = base.getValue(`setting_default_protocol_${s}`) || '';
            if (!dl || !base._protocolsFor(dl).length) return null;
            if (!base._protocolsFor(dl).some(p => p.id === proto)) return null;
            return { downloader: dl, protocol: proto };
        },
        setDefaultSelection(dl, proto) {
            const s = base._siteKey();
            base.setValue(`setting_default_downloader_${s}`, dl || '');
            base.setValue(`setting_default_protocol_${s}`, proto || '');
        },
        clearDefaultSelection() {
            const s = base._siteKey();
            base.deleteValue(`setting_default_downloader_${s}`);
            base.deleteValue(`setting_default_protocol_${s}`);
        },
        // 默认值按网盘分开存储，避免迅雷的多链/转码覆盖其他站点
        _siteKey() {
            const a = base._activeAdapter || {};
            return a.site || 'default';
        },
        _defaultNames() {
            const d = base.defaultSelection();
            if (!d) return '';
            const dl = DOWNLOADERS.find(x => x.id === d.downloader);
            const p = base._protocolsFor(d.downloader).find(x => x.id === d.protocol);
            return (dl ? dl.name : d.downloader) + ' · ' + (p ? p.name : d.protocol);
        },
        // 星标仅作标记，含义由文字表达，图标不改变对比度
        _defaultBtnHtml() {
            const d = base.defaultSelection();
            const same = !!d && downloadState.downloader === d.downloader && downloadState.protocol === d.protocol;
            const star = '<svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M6 1.5l1.4 2.8 3.1.45-2.25 2.2.53 3.1L6 8.6 3.22 10.05l.53-3.1L1.5 4.75l3.1-.45z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';
            if (!same) {
                return `<button type="button" id="fl-dl-default-btn" class="fl-dl-default-btn listener-dl-set-default" title="记住当前的下载器与协议，下次打开面板自动选中">${star}<span>设为默认</span></button>`;
            }
            const starOn = star.replace('fill="none"', 'fill="currentColor"');
            const cross = '<svg class="fl-dl-default-x" viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M2.8 2.8l6.4 6.4M9.2 2.8L2.8 9.2" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
            return `<button type="button" id="fl-dl-default-btn" class="fl-dl-default-btn is-set listener-dl-set-default" title="当前默认下载方式，点此取消">${starOn}<span class="fl-dl-default-tag">默认</span><span class="fl-dl-default-name">${base.esc(base._defaultNames())}</span>${cross}</button>`;
        },
        // 按当前选择更新文案，仅与默认值不同时显示 ✕
        _syncDefaultBtn() {
            const $b = $('#fl-dl-default-btn');
            if (!$b.length) return;
            const html = base._defaultBtnHtml();
            if ($b[0].outerHTML !== html) $b.replaceWith(html);
        },
        _applyDefaultSelection() {
            const d = base.defaultSelection();
            if (!d || downloadState.downloader) return false;   // 同页面内已选过就沿用
            const protos = base._protocolsFor(d.downloader);
            const pick = protos.find(p => p.id === d.protocol && base._protoUsable(p))
                || protos.find(p => base._protoUsable(p));
            if (!pick) return false;
            downloadState.downloader = d.downloader;
            downloadState.protocol = pick.id;
        },
        _rpcConfig() {
            const rpc = {
                domain: base.getValue('setting_rpc_domain'),
                port: base.getValue('setting_rpc_port'),
                path: base.getValue('setting_rpc_path'),
                token: base.getValue('setting_rpc_token'),
                dir: base.getValue('setting_rpc_dir'),
            };
            const remote = base.getValue('setting_rpc_remote');
            if (!base.validRpcDomain(rpc.domain) && !(remote && base.validRemoteHost(rpc.domain))) {
                base.panelNotice(remote
                    ? 'RPC主机无效，远程地址需带 http 或 https 协议且只填到域名或 IP'
                    : 'RPC主机无效，仅允许本机或内网地址（如 http://127.0.0.1）', 'error');
                return null;
            }
            const partErr = base.localPartError(rpc.port, rpc.path);
            if (partErr) {
                base.panelNotice('RPC ' + partErr, 'error');
                return null;
            }
            const dir = base.rpcDir(rpc.dir);
            rpc.dir = dir.dir;
            rpc.url = `${rpc.domain}:${rpc.port}${rpc.path}`;
            return rpc;
        },
        rpcAuthHint(response) {
            return response?.jsonrpc === '2.0' && /^unauthorized$/i.test(String(response.error?.message || '').trim())
                ? 'RPC 密钥错误：请检查「Aria 配置」中的密钥是否正确。'
                : '';
        },
        safeRpcFilename(name) {
            let s = String(name || '')
                .replace(/[\x00-\x1F\x7F]/g, '')
                .replace(/[/\\:*?"<>|]/g, '_')
                .replace(/\.\./g, '_')
                .replace(/^\.+/, '_');
            if (!s.trim()) return '';   // 交回 aria2 用链接的文件名，写死会撞名
            if (/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])[. ]*$/i.test(s)) s = '_' + s;   // 裸设备名会吞文件
            const m = /^(.*?)(\.[^\\/]{1,16})$/.exec(s);
            let stem = m ? m[1] : s, ext = m ? m[2] : '';
            // 按字节计：ext4/APFS 上限 255 字节，控制文件占 12
            const enc = new TextEncoder();
            let cps = Array.from(stem), bytes = enc.encode(stem + ext).length;
            while (cps.length > 1 && bytes > 243) bytes -= enc.encode(cps.pop()).length;
            return cps.join('') + ext;
        },
        rpcDir(dir) {
            let s = String(dir == null ? '' : dir).trim();
            if (/^".*"$/.test(s) || /^'.*'$/.test(s)) s = s.slice(1, -1);
            s = s.replace(/^([A-Za-z])：/, '$1:').trim();
            if (!s) return { dir: undefined, err: '' };
            if (/[\x00-\x1F\x7F]/.test(s)) return { dir: undefined, err: '保存路径含不可见字符，本次改用下载器默认目录' };
            if (!/^(?:[A-Za-z]:[\\/]|\\\\[^\\/]+[\\/][^\\/]|\/)/.test(s)) return { dir: undefined, err: '保存路径「' + s + '」不是完整路径，本次改用下载器默认目录；请填到具体目录，如 C:\\Downloads' };
            if (!/[^\\/]/.test(s)) return { dir: undefined, err: '保存路径「' + s + '」不是有效的保存目录，本次改用下载器默认目录' };
            const b = s.startsWith('\\\\?\\') || s.startsWith('\\\\.\\') ? s.slice(4) : s;
            if (b !== s && !/^(?:[A-Za-z]:[\\/]|\\\\)/.test(b)) return { dir: undefined, err: '保存路径「' + s + '」这种长路径写法不受支持，本次改用下载器默认目录' };
            if (/^(?:[A-Za-z]:|\\)/.test(b) && /[<>"|?*:]/.test(/^[A-Za-z]:/.test(b) ? b.slice(2) : b)) return { dir: undefined, err: '保存路径含文件名不允许的字符，本次改用下载器默认目录' };
            return { dir: s, err: '' };
        },
        getRandomString(len) {
            len = len || 16;
            let $chars = 'ABCDEFGHJKMNPQRSTWXYZabcdefhijkmnprstwxyz2345678';
            let maxPos = $chars.length;
            let pwd = '';
            for (let i = 0; i < len; i++) {
                pwd += $chars.charAt(Math.floor(Math.random() * maxPos));
            }
            return pwd;
        },
        getSign(e, t, a, n) {
            let i = "";
            if (t) {
                let s = Object.assign({}, t);
                i = JSON.stringify(s),
                    i = i.replace(/\s*/g, ""),
                    i = encodeURIComponent(i);
                let c = i.split(""),
                    u = c.sort();
                i = u.join("");
            }
            let A = md5(base.e(i));
            let l = md5(a + ":" + n);
            return md5(A + l).toUpperCase();
        },
        post(url, data, headers, type) {
                            if (this.isType(data) === 'object') {
                                data = JSON.stringify(data);
                            }
                            return new Promise((resolve, reject) => {
                                GM_xmlhttpRequest({
                                    method: "POST", url, headers, data,
                                    responseType: type || 'json',
                                    timeout: 30000,
                                    ontimeout: () => { reject(new Error('请求超时（30s）')); },
                                    onload: (res) => {
                                        if (type === 'blob') { resolve(res); return; }
                                        if (res.status >= 400) {
                                            const body = res.response || res.responseText || '';
                                            let msg = 'HTTP ' + res.status;
                                            let detail = '';
                                            // JSON 响应已解析为对象，避免二次解析
                                            let parsed = null;
                                            if (base.isType(body) === 'object') {
                                                parsed = body;
                                            } else {
                                                try {
                                                    parsed = JSON.parse(body);
                                                } catch (e) { /* non-JSON error body */ }
                                            }
                                            if (parsed) {
                                                msg = parsed.message || parsed.msg || parsed.code || msg;
                                                // 提取错误详情用于配置页诊断
                                                detail = String((parsed.error && parsed.error.message)
                                                    || parsed.message || parsed.msg || parsed.code || '');
                                            }
                                            const err = new Error(msg);
                                            err.detail = detail;
                                            err.rpcResponse = parsed;
                                            err.code = parsed ? (parsed.code || parsed.status) : undefined;
                                            reject(err);
                                            return;
                                        }
                                        resolve(res.response || res.responseText);
                                    },
                                    onerror: (err) => {
                                        reject(err);
                                    },
                                });
                            });
                        },
        get(url, headers, type) {
            headers = Object.assign({ 'Referer': location.origin }, headers);
            return new Promise((resolve, reject) => {
                GM_xmlhttpRequest({
                    method: "GET", url, headers,
                    responseType: type || 'json',
                    timeout: type === 'blob' ? 0 : 30000,
                    ontimeout: () => { reject(new Error('请求超时（30s）')); },
                    onload: (res) => {
                        resolve(res.response || res.responseText);
                    },
                    onerror: (err) => {
                        reject(err);
                    },
                });
            });
        },
        getFinalUrl(url, headers) {
            headers = Object.assign({ 'Referer': location.origin }, headers);
            return new Promise((resolve, reject) => {
                const retryWithGet = () => {
                    GM_xmlhttpRequest({
                        method: "GET", url,
                        headers: Object.assign({}, headers, { 'Range': 'bytes=0-0' }),
                        timeout: 10000,
                        ontimeout: () => { reject(new Error('请求超时（10s）')); },
                        onload: (res) => { resolve(res.finalUrl || url); },
                        onerror: () => { resolve(url); }
                    });
                };
                GM_xmlhttpRequest({
                    method: "HEAD", url, headers,
                    timeout: 10000,
                    ontimeout: retryWithGet,
                    onload: (res) => { resolve(res.finalUrl || url); },
                    onerror: retryWithGet
                });
            });
        },
        stringify(obj) {
            let str = '';
            for (var key in obj) {
                if (obj.hasOwnProperty(key)) {
                    var value = obj[key];
                    if (Array.isArray(value)) {
                        for (var i = 0; i < value.length; i++) {
                            str += encodeURIComponent(key) + '=' + encodeURIComponent(value[i]) + '&';
                        }
                    } else {
                        str += encodeURIComponent(key) + '=' + encodeURIComponent(value) + '&';
                    }
                }
            }
            return str.slice(0, -1);
        },
        addStyle(id, tag, css) {
            tag = tag || 'style';
            let doc = document, styleDom = doc.getElementById(id);
            if (styleDom) return;
            let style = doc.createElement(tag);
            style.rel = 'stylesheet';
            style.id = id;
            tag === 'style' ? style.innerHTML = css : style.href = css;
            doc.getElementsByTagName('head')[0].appendChild(style);
        },
        sleep(time) {
            return new Promise(resolve => setTimeout(resolve, time));
        },
        findReact(dom, traverseUp = 0) {
            if (!dom) return null;
            const key = Object.keys(dom).find(key => {
                return key.startsWith("__reactFiber$")
                    || key.startsWith("__reactInternalInstance$");
            });
            if (!key) return null;
            const domFiber = dom[key];
            if (domFiber == null) return null;
            if (domFiber._currentElement) {
                let compFiber = domFiber._currentElement._owner;
                for (let i = 0; i < traverseUp; i++) {
                    if (!compFiber || !compFiber._currentElement) return null;
                    compFiber = compFiber._currentElement._owner;
                }
                return compFiber ? compFiber._instance : null;
            }
            const GetCompFiber = fiber => {
                let parentFiber = fiber.return;
                while (parentFiber && typeof parentFiber.type == "string") {
                    parentFiber = parentFiber.return;
                }
                return parentFiber;
            };
            let compFiber = GetCompFiber(domFiber);
            if (!compFiber) return null;
            for (let i = 0; i < traverseUp; i++) {
                compFiber = GetCompFiber(compFiber);
                if (!compFiber) return null;
            }
            return compFiber.stateNode || compFiber;
        },
        rpcDefaults: { domain: 'http://localhost', port: '16800', path: '/jsonrpc', token: '', dir: '', remote: false },
        bcDefaults: { domain: 'http://localhost', port: '8080', path: '/panel/task_add_httpftp_result', user: '', pass: '', dir: '', remote: false },
        initDefaultConfig() {
            let value = [
                { name: 'setting_rpc_domain', value: base.rpcDefaults.domain },
                { name: 'setting_rpc_port', value: base.rpcDefaults.port },
                { name: 'setting_rpc_path', value: base.rpcDefaults.path },
                { name: 'setting_rpc_token', value: base.rpcDefaults.token },
                { name: 'setting_rpc_dir', value: base.rpcDefaults.dir },
                { name: 'setting_rpc_remote', value: base.rpcDefaults.remote },
                { name: 'setting_bitcomet_domain', value: base.bcDefaults.domain },
                { name: 'setting_bitcomet_port', value: base.bcDefaults.port },
                { name: 'setting_bitcomet_path', value: base.bcDefaults.path },
                { name: 'setting_bitcomet_user', value: base.bcDefaults.user },
                { name: 'setting_bitcomet_pass', value: base.bcDefaults.pass },
                { name: 'setting_bitcomet_dir', value: base.bcDefaults.dir },
                { name: 'setting_bitcomet_remote', value: base.bcDefaults.remote },
            ];
            value.forEach((v) => {
                base.getValue(v.name) === undefined && base.setValue(v.name, v.value);
            });
            if (base.getValue('setting_rpc_dir') === 'C:') base.setValue('setting_rpc_dir', '');
            Object.keys(SETTING_CHOICES).forEach((k) => {
                base.getValue(k) === undefined && base.setValue(k, base.settingChoiceDefault(k));
            });
        },
        showSetting() {
            const rpcVal = `${base.getValue('setting_rpc_domain')}:${base.getValue('setting_rpc_port')}${base.getValue('setting_rpc_path')}`;
            const idmId = base._idmId();
            let colorBtn = '';
            SETTING_CHOICES.setting_theme_color.list.forEach((v) => {
                colorBtn += `<div data-color="${v}" style="background: ${v};border: 1px solid ${v}" class="fl-color-box listener-color ${v === base.settingChoice('setting_theme_color') ? 'checked' : ''}" tabindex="0" role="button"></div>`;
            });
            let termOpts = '';
            Object.keys(terminalType).forEach(k => {
                termOpts += `<option value="${k}" ${base.settingChoice('setting_terminal_type') === k ? 'selected' : ''}>${terminalType[k]}</option>`;
            });
            const dom = `<div class="fl-setting-list">
                <div class="fl-setting-row fl-setting-row-click listener-open-idm-setting">
                    <div class="fl-setting-row-main"><div class="fl-setting-row-name">IDM 客户端</div><div class="fl-setting-row-sub">客户端 ID：${base.esc(idmId)}</div></div>
                </div>
                <div class="fl-setting-row fl-setting-row-click listener-open-rpc-setting">
                    <div class="fl-setting-row-main"><div class="fl-setting-row-name">Aria 配置</div><div class="fl-setting-row-sub">${base.esc(rpcVal)}</div></div>
                </div>
                <div class="fl-setting-row fl-setting-row-click listener-open-bc-setting">
                    <div class="fl-setting-row-main"><div class="fl-setting-row-name">BitComet 配置</div><div class="fl-setting-row-sub">${base.esc(base.getValue('setting_bitcomet_domain') || '')}:${base.esc(base.getValue('setting_bitcomet_port') || '')}${base.esc(base.getValue('setting_bitcomet_path') || '')}</div></div>
                </div>
                <div class="fl-setting-row">
                    <div class="fl-setting-row-main"><div class="fl-setting-row-name">终端类型</div></div>
                    <select class="fl-input listener-terminal fl-setting-select">${termOpts}</select>
                </div>
                <div class="fl-setting-row">
                    <div class="fl-setting-row-main"><div class="fl-setting-row-name">主题颜色</div></div>
                    <div class="fl-color">${colorBtn}</div>
                </div>
                <div class="fl-setting-row">
                    <div class="fl-setting-row-main"><div class="fl-setting-row-name">深色模式</div><div class="fl-setting-row-sub listener-theme-mode-sub">${base.settingChoiceLabel('setting_theme_mode')}</div></div>
                    <button type="button" class="fl-input listener-theme-mode fl-setting-theme-btn">${base.settingChoiceLabel('setting_theme_mode')}</button>
                </div>
                <div class="fl-setting-help">帮助：<a href="https://www.youxiaohou.com/zh-cn/motrix.html" target="_blank" rel="noreferrer noopener">RPC 配置说明</a> · <a href="https://www.youxiaohou.com/zh-cn/curl.html" target="_blank" rel="noreferrer noopener">cURL 使用教程</a> · <a href="https://github.com/Wjavan/FerryLink" target="_blank" rel="noreferrer noopener">项目主页</a></div>
            </div>`;
            Swal.fire({
                title: '助手配置',
                html: dom,
                width: 520,
                showCloseButton: true,
                showConfirmButton: false,
                footer: '',
                target: document.body,
                customClass: {
                    container: 'ferrylink-swal-container',
                    popup: 'ferrylink-swal-popup'
                },
                didOpen: () => {
                    const container = Swal.getContainer();
                    const popup = Swal.getPopup();
                    if (container) container.style.setProperty('z-index', '2147483647', 'important');
                    if (popup) popup.style.setProperty('z-index', '2147483647', 'important');
                },
            }).then(() => {
                if (base._settingNav) { base._settingNav = false; return; }
                message.success('设置成功！');
                history.go(0);
            }).catch(err => {
                console.error('[showSetting] Swal.fire error:', err);
            });
            this._bindSettingEvents();
        },
        showRPCSetting(fromSetting) {
            const dom = `<div>
                <div class="fl-dl-intro fl-rpc-intro">
                    <div>本页配置 Aria2 / Motrix / MDM / FluxDown 的 JSON-RPC 参数。</div>
                    <div class="fl-rpc-ports">
                        <div class="fl-rpc-port-heading">默认端口</div>
                        <div class="fl-rpc-port-list">
                            <div><span>Aria2 / MDM</span><b>6800</b></div>
                            <div><span>Motrix</span><b>16800</b></div>
                            <div><span>FluxDown</span><b>17800</b></div>
                        </div>
                    </div>
                </div>
                <label class="fl-setting-label"><div class="fl-label">RPC主机</div><input type="text" placeholder="主机地址，需带上http(s)://" class="fl-input listener-domain" value="${base.esc(base.getValue('setting_rpc_domain'))}"></label>
                <label class="fl-setting-label"><div class="fl-label">RPC端口</div><input type="text" placeholder="端口号" class="fl-input listener-port" value="${base.esc(base.getValue('setting_rpc_port'))}"></label>
                <label class="fl-setting-label"><div class="fl-label">RPC路径</div><input type="text" placeholder="路径，默认为/jsonrpc" class="fl-input listener-path" value="${base.esc(base.getValue('setting_rpc_path'))}"></label>
                <label class="fl-setting-label"><div class="fl-label">RPC密钥</div><input type="password" autocomplete="off" placeholder="无密钥无需填写" class="fl-input listener-token" value="${base.esc(base.getValue('setting_rpc_token'))}"></label>
                <label class="fl-setting-label"><div class="fl-label">保存路径</div><input type="text" placeholder="留空则使用下载器默认目录；Windows 请填完整路径，如 C:\\Downloads" class="fl-input listener-dir" value="${base.esc(base.getValue('setting_rpc_dir'))}"></label>
                <label class="fl-remote-setting" title="启用后允许配置公网 RPC 地址。地址须填写带 http:// 或 https:// 的域名或 IP；端口和路径分别填写。使用 HTTP 时，访问密钥及部分网盘的登录 Cookie 将以明文传输。"><input type="checkbox" class="listener-remote" ${base.getValue('setting_rpc_remote') ? 'checked' : ''}><span class="fl-remote-switch" aria-hidden="true"></span><span class="fl-remote-label">允许远程访问</span></label>
                <div class="fl-setting-actions"><button type="button" class="fl-dl-btn fl-dl-btn-secondary listener-reset-rpc">恢复默认</button><button type="button" class="fl-dl-btn fl-dl-btn-secondary listener-test-rpc">测试连接</button></div>
            </div>`;
            Swal.fire({
                title: 'Aria 配置',
                html: dom,
                showCloseButton: true,
                showConfirmButton: false,
                target: document.body,
                customClass: {
                    container: 'ferrylink-swal-container',
                    popup: 'ferrylink-swal-popup fl-popup-flip'
                },
                didOpen: () => {
                    const container = Swal.getContainer();
                    const popup = Swal.getPopup();
                    if (container) container.style.setProperty('z-index', '2147483647', 'important');
                    if (popup) popup.style.setProperty('z-index', '2147483647', 'important');
                },
                willClose: () => {
                    if (fromSetting) base.showSetting();
                    else { message.success('设置成功！'); history.go(0); }
                },
            });
            this._bindSettingEvents();
        },
        showIDMSetting(fromSetting) {
            const idmId = base._idmId();
            const dom = `<div>
                <label class="fl-setting-label"><div class="fl-label">客户端 ID</div><span class="fl-idm-field"><input type="text" placeholder="IDM 多配置时的客户端编号，默认 1" class="fl-input listener-idm-id" data-idm="${base.esc(idmId)}" aria-describedby="fl-idm-tip" value="${base.esc(idmId)}"><span class="fl-idm-bubble" id="fl-idm-tip" role="status" aria-live="polite"><svg class="fl-idm-bubble-icon" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><circle cx="8" cy="8" r="7" fill="#f2c14e"/><path d="M8 4.2v4.4" stroke="#1f2533" stroke-width="1.6" stroke-linecap="round"/><circle cx="8" cy="11.3" r=".95" fill="#1f2533"/></svg>仅接受数字，其它字符自动过滤</span></span></label>
                <div class="fl-setting-tip-text">Client ID 是 IDM 用来区分不同浏览器捕获扩展的编号，多浏览器需各配一个，填错会导致推送失败，一般保持默认 1 即可。取值方法：浏览器进入 IDM 扩展的「管理扩展/调试附加组件」检查视图，在 DevTools 的「应用程序/存储 → 扩展存储 → 本地」里找 client 对应的数字。</div>
            </div>`;
            Swal.fire({
                title: 'IDM 客户端设置',
                html: dom,
                showCloseButton: true,
                showConfirmButton: false,
                target: document.body,
                customClass: {
                    container: 'ferrylink-swal-container',
                    popup: 'ferrylink-swal-popup fl-popup-flip'
                },
                didOpen: () => {
                    const container = Swal.getContainer();
                    const popup = Swal.getPopup();
                    if (container) container.style.setProperty('z-index', '2147483647', 'important');
                    if (popup) popup.style.setProperty('z-index', '2147483647', 'important');
                },
                willClose: () => {
                    if (fromSetting) base.showSetting();
                    else { message.success('设置成功！'); history.go(0); }
                },
            });
            this._bindSettingEvents();
        },
        showBitcometSetting(fromSetting) {
            const domain = base.getValue('setting_bitcomet_domain') || '';
            const port = base.getValue('setting_bitcomet_port') || '8080';
            const path = base.getValue('setting_bitcomet_path') || '/panel/task_add_httpftp_result';
            const user = base.getValue('setting_bitcomet_user') || '';
            const pass = base.getValue('setting_bitcomet_pass') || '';
            const dir = base.getValue('setting_bitcomet_dir') || '';
            const dom = `<div>
                <label class="fl-setting-label"><div class="fl-label">服务器地址</div><input type="text" placeholder="主机地址，需带上http(s)://" class="fl-input listener-bc-domain" value="${base.esc(domain)}"></label>
                <label class="fl-setting-label"><div class="fl-label">服务器端口</div><input type="text" placeholder="端口号，一般为 8080" class="fl-input listener-bc-port" value="${base.esc(port)}"></label>
                <label class="fl-setting-label"><div class="fl-label">请求路径</div><input type="text" placeholder="一般为 /panel/task_add_httpftp_result" class="fl-input listener-bc-path" value="${base.esc(path)}"></label>
                <label class="fl-setting-label"><div class="fl-label">服务器账号</div><input type="text" placeholder="远程下载服务的账号，无账号无需填写" class="fl-input listener-bc-user" value="${base.esc(user)}"></label>
                <label class="fl-setting-label"><div class="fl-label">服务器密码</div><input type="password" placeholder="远程下载服务的密码，无密码无需填写" class="fl-input listener-bc-pass" value="${base.esc(pass)}"></label>
                <label class="fl-setting-label"><div class="fl-label">保存路径</div><input type="text" placeholder="文件下载后保存路径，留空则使用 BitComet 默认目录" class="fl-input listener-bc-dir" value="${base.esc(dir)}"></label>
                <label class="fl-remote-setting" title="启用后允许配置公网 BitComet 服务地址。地址须填写带 http:// 或 https:// 的域名或 IP；端口和路径分别填写。使用 HTTP 时，账号和密码将以明文传输。"><input type="checkbox" class="listener-bc-remote" ${base.getValue('setting_bitcomet_remote') ? 'checked' : ''}><span class="fl-remote-switch" aria-hidden="true"></span><span class="fl-remote-label">允许远程访问</span></label>
                <div class="fl-setting-actions"><button type="button" class="fl-dl-btn fl-dl-btn-secondary listener-reset-bc">恢复默认</button><button type="button" class="fl-dl-btn fl-dl-btn-secondary listener-test-bc">测试连接</button></div>
            </div>`;
            Swal.fire({
                title: 'BitComet 配置',
                html: dom,
                showCloseButton: true,
                showConfirmButton: false,
                target: document.body,
                customClass: {
                    container: 'ferrylink-swal-container',
                    popup: 'ferrylink-swal-popup fl-popup-flip'
                },
                didOpen: () => {
                    const container = Swal.getContainer();
                    const popup = Swal.getPopup();
                    if (container) container.style.setProperty('z-index', '2147483647', 'important');
                    if (popup) popup.style.setProperty('z-index', '2147483647', 'important');
                },
                willClose: () => {
                    if (fromSetting) base.showSetting();
                    else { message.success('设置成功！'); history.go(0); }
                },
            });
            this._bindSettingEvents();
        },
        _bindSettingEvents() {
            if (this.settingBound) return;
            this.settingBound = true;
            doc.on('click', '.listener-color', (e) => {
                const picked = e.target.dataset.color;
                if (base.settingChoice('setting_theme_color') === picked || base._themeSwitching) return;
                base.setValue('setting_theme_color', picked);
                message.success('切换成功！');
                // 主色须重载后生效，先渲染一帧提示再继续
                base._themeSwitching = true;
                setTimeout(() => history.go(0), 150);
            });
            doc.on('keydown', '.listener-color', (e) => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.currentTarget.click(); }
            });
            doc.on('click', '.listener-theme-mode', () => {
                const modes = SETTING_CHOICES.setting_theme_mode.list;
                const next = modes[(modes.indexOf(base.settingChoice('setting_theme_mode')) + 1) % modes.length];
                base.setValue('setting_theme_mode', next);
                base.applyThemeMode();
                $('.listener-theme-mode').text(base.settingChoiceLabel('setting_theme_mode'));
                $('.listener-theme-mode-sub').text(base.settingChoiceLabel('setting_theme_mode'));
            });
            doc.on('input', '.listener-domain', async (e) => {
                base.setValue('setting_rpc_domain', e.target.value);
            });
            doc.on('input', '.listener-port', async (e) => {
                base.setValue('setting_rpc_port', e.target.value);
            });
            doc.on('input', '.listener-path', async (e) => {
                base.setValue('setting_rpc_path', e.target.value);
            });
            doc.on('input', '.listener-token', async (e) => {
                base.setValue('setting_rpc_token', e.target.value);
            });
            doc.on('input', '.listener-dir', async (e) => {
                base.setValue('setting_rpc_dir', e.target.value);
            });
            doc.on('change', '.listener-remote', async (e) => {
                base.setValue('setting_rpc_remote', e.target.checked);
            });
            doc.on('change', '.listener-bc-remote', async (e) => {
                base.setValue('setting_bitcomet_remote', e.target.checked);
            });
            doc.on('input', '.listener-idm-id', async (e) => {
                const el = e.target, raw = el.value || '';
                // 输入过程中会经过 0 与前导零，正整数交由 _idmIdNorm 处理
                if (raw !== '' && !/^\d+$/.test(raw)) {
                    el.value = el.dataset.idm || '';
                    el.setAttribute('aria-invalid', 'true');
                    const bubble = $(el).siblings('.fl-idm-bubble');
                    bubble.addClass('fl-shown');
                    // 先移除再重排，连续出错时动画方可重播
                    bubble.removeClass('is-shake');
                    void bubble[0].offsetWidth;
                    bubble.addClass('is-shake');
                    clearTimeout(bubble.data('hide'));
                    bubble.data('hide', setTimeout(() => {
                        bubble.removeClass('fl-shown');
                        el.removeAttribute('aria-invalid');
                    }, 2400));
                    return;
                }
                el.removeAttribute('aria-invalid');
                const digits = raw.replace(/^0+/, '');
                if (digits !== raw) el.value = digits;
                el.dataset.idm = digits;
                if (digits !== '') base.setValue('setting_idm_rpc', [{ id: digits, default: true }]);
            });
            doc.on('change', '.listener-idm-id', async (e) => {
                const v = base._idmIdNorm(e.target.value) || '1';
                e.target.dataset.idm = v;
                e.target.removeAttribute('aria-invalid');
                e.target.value = v;
                base.setValue('setting_idm_rpc', [{ id: v, default: true }]);
            });
            doc.on('change', '.listener-terminal', async (e) => {
                base.setValue('setting_terminal_type', e.target.value);
            });
            doc.on('click', '.listener-open-rpc-setting', () => {
                base._settingNav = true;
                Swal.close();
                base.showRPCSetting(true);
            });
            doc.on('click', '.listener-open-idm-setting', () => {
                base._settingNav = true;
                Swal.close();
                base.showIDMSetting(true);
            });
            doc.on('click', '.listener-open-bc-setting', () => {
                base._settingNav = true;
                Swal.close();
                base.showBitcometSetting(true);
            });
            doc.on('input', '.listener-bc-domain', async (e) => {
                base.setValue('setting_bitcomet_domain', e.target.value);
            });
            doc.on('input', '.listener-bc-port', async (e) => {
                base.setValue('setting_bitcomet_port', e.target.value);
            });
            doc.on('input', '.listener-bc-path', async (e) => {
                base.setValue('setting_bitcomet_path', e.target.value);
            });
            doc.on('input', '.listener-bc-user', async (e) => {
                base.setValue('setting_bitcomet_user', e.target.value);
            });
            doc.on('input', '.listener-bc-pass', async (e) => {
                base.setValue('setting_bitcomet_pass', e.target.value);
            });
            doc.on('input', '.listener-bc-dir', async (e) => {
                base.setValue('setting_bitcomet_dir', e.target.value);
            });
            doc.on('click', '.listener-test-rpc', async (e) => {
                const $btn = $(e.currentTarget).prop('disabled', true).text('测试中…');
                await base.testRpcConnection();
                $btn.prop('disabled', false).text('测试连接');
            });
            doc.on('click', '.listener-test-bc', async (e) => {
                const $btn = $(e.currentTarget).prop('disabled', true).text('测试中…');
                await base.testBitcometConnection();
                $btn.prop('disabled', false).text('测试连接');
            });
            doc.on('click', '.listener-reset-rpc', () => {
                if (!window.confirm('将重置共用的 Aria 配置为默认值？当前自定义设置会被覆盖。')) return;
                Object.entries(base.rpcDefaults).forEach(([field, value]) => {
                    base.setValue('setting_rpc_' + field, value);
                    if (field === 'remote') $('.listener-remote').prop('checked', value);
                    else $('.listener-' + field).val(value);
                });
                base.panelNotice('Aria 配置已恢复默认', 'success');
            });
            doc.on('click', '.listener-reset-bc', () => {
                if (!window.confirm('将重置所有 BitComet 配置为默认值？当前自定义设置会被覆盖。')) return;
                Object.entries(base.bcDefaults).forEach(([field, value]) => {
                    base.setValue('setting_bitcomet_' + field, value);
                    if (field === 'remote') $('.listener-bc-remote').prop('checked', value);
                    else $('.listener-bc-' + field).val(value);
                });
                base.panelNotice('BitComet 配置已恢复默认', 'success');
            });
        },
        // 编号为正整数，先去除前导零；不合法时返回空串
        _idmIdNorm(v) {
            if (typeof v !== 'string' && typeof v !== 'number') return '';
            const s = String(v).trim().replace(/^0+/, '');
            return /^\d+$/.test(s) ? s : '';
        },
        _idmId() {
            const idmCfg = base.settingChoice('setting_idm_rpc');
            return (Array.isArray(idmCfg) ? (idmCfg.find(i => i && i.default) || idmCfg[0] || {}).id : (idmCfg && idmCfg.id)) || '1';
        },
        async testRpcConnection() {
            const domain = base.getValue('setting_rpc_domain'),
                port = base.getValue('setting_rpc_port'),
                path = base.getValue('setting_rpc_path'),
                token = base.getValue('setting_rpc_token');
            const remote = base.getValue('setting_rpc_remote');
            if (!base.validRpcDomain(domain) && !(remote && base.validRemoteHost(domain))) {
                base.panelNotice(remote
                    ? '请先填写正确的 RPC 主机，远程地址需带 http 或 https 协议且只填到域名或 IP'
                    : '请先填写正确的 RPC 主机（仅允许本机或内网地址）', 'error');
                return;
            }
            const pErr = base.localPartError(port, path);
            if (pErr) { base.panelNotice('RPC ' + pErr, 'error'); return; }
            const url = `${domain}:${port}${path}`;
            try {
                const res = await base.post(url, { id: Date.now(), jsonrpc: '2.0', method: 'aria2.getVersion', params: [`token:${token || ''}`] });
                const result = res && res.result;
                if (result && result.version) {
                    const feature = Array.isArray(result.enabledFeatures)
                        ? result.enabledFeatures.find(value => /^Mister Download Manager/.test(value))
                        : '';
                    base.panelNotice('连接成功' + (feature ? '，' + feature : '！aria2 版本：' + result.version), 'success');
                } else {
                    const why = (res && res.error && res.error.message) || '';
                    base.panelNotice(base.rpcAuthHint(res) || 'RPC 拒绝请求：' + (why || '未知错误（请检查密钥与路径）'), 'error');
                }
            } catch (e) {
                const why = (e && e.detail) || '';
                const authHint = base.rpcAuthHint(e?.rpcResponse);
                if (authHint) {
                    base.panelNotice(authHint, 'error');
                    return;
                }
                base.panelNotice('无法连接 RPC（' + domain + ':' + port + '）' + (why ? '：' + why : '') + '，请确认下载器已启动且 RPC 服务已开启', 'error');
            }
        },
        async testBitcometConnection(silent) {
            const domain = base.getValue('setting_bitcomet_domain'),
                port = base.getValue('setting_bitcomet_port'),
                path = base.getValue('setting_bitcomet_path'),
                user = base.getValue('setting_bitcomet_user'),
                pass = base.getValue('setting_bitcomet_pass');
            const remote = base.getValue('setting_bitcomet_remote');
            if (!base.validRpcDomain(domain) && !(remote && base.validRemoteHost(domain))) {
                if (!silent) base.panelNotice(remote
                    ? '请先填写正确的服务器地址，远程地址需带 http 或 https 协议且只填到域名或 IP'
                    : '请先填写正确的服务器地址（仅允许本机或内网地址）', 'error');
                return false;
            }
            const pErr = base.localPartError(port, path);
            if (pErr) { if (!silent) base.panelNotice('BitComet ' + pErr, 'error'); return false; }
            const url = domain + ':' + port + path;
            const origin = domain + ':' + port;
            try {
                await this.post(url, 'a=1', {
                    'Authorization': 'Basic ' + this.e(user + ':' + pass),
                    'Content-Type': 'application/x-www-form-urlencoded',
                    'Cache-Control': 'max-age=0',
                    'Origin': origin,
                    'Referer': origin + '/panel/task_add_httpftp',
                    'User-Agent': navigator.userAgent,
                }, 'text');
                if (!silent) base.panelNotice('连接成功', 'success');
                return true;
            } catch (e) {
                if (silent) return false;
                const msg = (e && e.message) || '';
                if (/401/.test(msg)) base.panelNotice('服务器已连接，但账号或密码错误', 'warning');
                else base.panelNotice('无法连接 BitComet（' + domain + ':' + port + '）' + (msg ? '：' + msg : ''), 'error');
                return false;
            }
        },
        registerMenuCommand() {
            GM_registerMenuCommand('设置', () => {
                this.showSetting();
            });
        },
        // 先关闭上次弹窗，否则将沿用其位置
        loading() {
            Swal.close();
            Swal.fire({
                position: 'center',
                title: '获取下载链接',
                html: '<div class="fl-fetch-progress">正在获取…</div>',
                allowOutsideClick: false,
                showConfirmButton: false
            });
            Swal.showLoading();
        },
        panelNotice(text, type, ms) {
            base._lastNotice = text;
            $('.fl-dl-toast').remove();
            const $t = $(`<div class="fl-dl-toast${type ? ' fl-dl-toast-' + type : ''}"><span>${base.esc(text)}</span></div>`);
            $t.attr('role', type === 'error' ? 'alert' : 'status');
            $('body').append($t);
            $t.hide().fadeIn(180);
            clearTimeout(this._noticeTimer);
            this._noticeTimer = setTimeout(() => { $t.fadeOut(200, () => $t.remove()); }, ms || 2500);
        },
        createTip() {
            doc.on('click', '.fl-dl-chip[data-type="downloader"]', (e) => {
                const id = e.currentTarget.dataset.id;
                const oldProto = downloadState.protocol;
                $('.fl-dl-chip[data-type="downloader"]').removeClass('active');
                if (downloadState.downloader === id) {
                    downloadState.downloader = '';
                    downloadState.protocol = '';
                    base._updateProtocolChips();
                    base._updateMainButton();
                    return;
                }
                downloadState.downloader = id;
                $(e.currentTarget).addClass('active');
                const protos = base._protocolsFor(id);
                if (oldProto && protos.some(p => p.id === oldProto)) {
                    downloadState.protocol = oldProto;
                } else {
                    downloadState.protocol = protos.length === 1 ? protos[0].id : '';
                }
                base._updateProtocolChips();
                base._updateMainButton();
            });
            doc.on('click', '.fl-dl-chip[data-type="protocol"]', (e) => {
                if (!downloadState.downloader) { base.panelNotice('请先在上方选择下载器', 'info'); return; }
                downloadState.protocol = e.currentTarget.dataset.id;
                $('.fl-dl-chip[data-type="protocol"]').removeClass('active');
                $(e.currentTarget).addClass('active');
                base._updateMainButton();
                base._paintLinkCells();
                base._syncDefaultBtn();
            });
            doc.on('click', '.listener-dl-execute', async () => {
                if (!downloadState.downloader || !downloadState.protocol) return;
                if (!base.panelFiles || !base.panelFiles.length) return;
                const files = base.panelFiles.map((f, i) => ({ ...f, _idx: i }));
                // 探测到 XDM 未运行时，须在点击手势内调起协议，否则可能被浏览器拦截
                if (downloadState.protocol === 'xdm' && base._xdmDown === true) base.launchXDM();
                await base.executeAction(files, base._activeAdapter);
            });
            doc.on('click', '.listener-dl-copy-name', (e) => {
                if (!base.panelFiles || !base.panelFiles.length) return;
                const names = base.panelFiles.filter(f => !f.isFolder).map(f => f.filename);
                const $btn = $(e.currentTarget);
                const old = $btn.text();
                if (!names.length) { $btn.text('没有可复制的文件名'); setTimeout(() => $btn.text(old), 1500); return; }
                base.setClipboard(names.join('\n'));
                $btn.text('复制完成：成功 ' + names.length + '，失败 0');
                setTimeout(() => $btn.text(old), 1500);
            });
            doc.on('click', '.listener-dl-copy-link', (e) => {
                if (!base.panelFiles || !base.panelFiles.length) return;
                const useMedia = downloadState.protocol === 'transcode' && base._hasMediaLink();
                const links = base.panelFiles.filter(f => !f.isFolder).map(f => useMedia ? f.mediaLink : f.dlink).filter(u => u && /^https?:\/\//.test(u));
                const $btn = $(e.currentTarget);
                const old = $btn.text();
                if (!links.length) { $btn.text('没有可复制的链接'); setTimeout(() => $btn.text(old), 1500); return; }
                base.setClipboard(links.join('\n'));
                $btn.text('复制完成：成功 ' + links.length + '，失败 0');
                setTimeout(() => $btn.text(old), 1500);
            });
            doc.on('click', '.listener-dl-set-default', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const cur = base.defaultSelection();
                const same = cur && cur.downloader === downloadState.downloader && cur.protocol === downloadState.protocol;
                if (same) {
                    base.clearDefaultSelection();
                    base.panelNotice('已取消默认下载方式', 'info');
                } else if (downloadState.downloader && downloadState.protocol) {
                    base.setDefaultSelection(downloadState.downloader, downloadState.protocol);
                    base.panelNotice('已设为默认：' + base._defaultNames(), 'success');
                } else {
                    base.panelNotice('请先选择下载器和协议，再设为默认', 'info');
                    return;
                }
                $('#fl-dl-default-btn').replaceWith(base._defaultBtnHtml());
            });
            doc.on('click', '.listener-open-setting', (e) => {
                e.preventDefault();
                e.stopPropagation();
                base.showSetting();
            });
            doc.on('click', '.listener-dl-confirm', () => Swal.close());
            doc.on('click', '.listener-dl-retry', async () => {
                const adapter = base._activeAdapter;
                if (!adapter) return;
                base.loading();
                try { await adapter.getPCSLink(); }
                catch (err) { Swal.close(); base.renderErrorPanel('获取下载链接失败：' + (err && err.message || '未知错误'), adapter); }
                finally { if (document.querySelector('.swal2-popup.swal2-loading')) Swal.close(); }
            });
        },
        createDownloadIframe() {
            if ($('#downloadIframe').length > 0) return;
            let $div = $('<div style="padding:0;margin:0;display:block"></div>');
            let $iframe = $('<iframe src="about:blank" id="downloadIframe" style="display:none"></iframe>');
            $div.append($iframe);
            $('body').append($div);
        },
        // 窗口链指未转存或链上带 rg 窗口参数的链
        _isWindowShareChain(link, restored) {
            return this._isXunleiShare() && (!restored || /[?&]rg=[^&]/.test(link || ''));
        },
        // 按 rg 窗口与片尾估算可读字节
        _readableBytes(link, total) {
            const size = +total || 0;
            if (!size || !link) return 0;
            const m = RE_SIZE_F.exec(link);
            const declared = m ? Number(m[1]) : size;
            const rg = /[?&]rg=([^&]+)/.exec(link);   // rg= 空值等同无窗口
            let head;
            if (!rg) head = declared;
            else {
                const m = /^(\d+)-(\d+)$/.exec(rg[1]);
                head = m ? Number(m[2]) + 1 : 10 * 1024 * 1024;
            }
            return Math.min(declared, head + 10 * 1024 * 1024);
        },
        _withName(link, filename) {
            try {
                if (!/^dl-c-[\w-]+\.drive\.quark\.cn$/i.test(new URL(link).hostname)) return link;
            } catch (e) { return link; }
            if (/[?&]filename=/i.test(link)) return link;
            const name = base.fixFilename(filename || '');
            if (!name) return link;
            return link + (link.indexOf('?') >= 0 ? '&' : '?') + 'filename=' + encodeURIComponent(name);
        },
        async iframeDownload(link, filename, onProgress, restored, altLink) {
            if (!/^https?:\/\//i.test(link)) {
                base.panelNotice('提示：下载链接无效！', 'error');
                return false;
            }
            // 城通直链携带 inline，浏览器会将其作为播放地址
            if (/ctfile\.|545c\.com/.test(location.host)) {
                let name = '';
                try { name = decodeURIComponent((link.match(/[?&]fname=([^&]*)/) || [])[1] || ''); } catch (e) { }
                name = base.fixFilename(name).slice(0, 120) || 'download';
                let why = '';
                try { return await this._swDownload(link, name); }
                catch (e) { why = (e && e.message) || '中转不可用'; }
                let r = await this._opfsDownload(link, name);
                if (r && r.ok) return r;
                // 两种方式均不可用时改用浏览器打开
                GM_openInTab(link, { active: false, insert: true, setParent: true });
                base.panelNotice('脚本取不回这条直链（' + why + '），已在新标签打开', 'info', 9000);
                return { ok: true };
            }
            link = base._withName(link, filename);
            // 未转存视频可能为媒体流，须落盘
            if (base._isWindowShareChain(link, restored)) {
                const name = base.fixFilename(filename || '') || 'download';
                let r = await this._opfsDownload(link, name, onProgress);
                if (r && r.ok) return r;
                const reasons = [(r && r.why) || '未知原因'];
                // 转码链被节点拒绝时改用原片候补
                if (altLink && /^https?:\/\//.test(altLink) && altLink !== link) {
                    r = await this._opfsDownload(altLink, name, onProgress);
                    if (r && r.ok) return r;
                    const why = (r && r.why) || '未知原因';
                    if (!reasons.includes(why)) reasons.push(why);
                }
                return { ok: false, why: reasons.join('；') };
            }
            this.createDownloadIframe();
            $('#downloadIframe').attr('src', link);
            return true;
        },
        // 借助城通 SW 中转：其为响应添加 attachment 头
        async _swDownload(url, filename) {
            let bridge = document.createElement('iframe');
            bridge.hidden = true;
            bridge.src = new URL('/download/bridge.html', location.href).href;
            let ch = new MessageChannel();
            let dropBridge = () => { try { bridge.remove(); } catch (e) { } };
            let streamUrl = await new Promise((resolve, reject) => {
                let timer = setTimeout(() => reject(new Error('存储通道没起来')), 15000);
                ch.port1.onmessage = (e) => {
                    let d = e.data;
                    if (d && d.url) {
                        clearTimeout(timer);
                        let u;
                        try { u = new URL(String(d.url), location.href); } catch (err) { return reject(err); }
                        if (u.origin !== location.origin) return reject(new Error('存储来源不对'));
                        resolve(u.href);
                    } else if (d && d.error) {
                        clearTimeout(timer); reject(new Error(String(d.error)));
                    } else if (d === 'ack' && ch._ack) {
                        ch._ack(); ch._ack = null;
                    }
                };
                bridge.onload = () => bridge.contentWindow.postMessage(
                    { type: 'ctfile-download', fileName: filename, size: 0 }, location.origin, [ch.port2]
                );
                document.body.appendChild(bridge);
            }).catch((e) => { dropBridge(); throw e; });

            // 先发起一次请求，跨域与 4xx 在此暴露
            let resp;
            try {
                resp = await fetch(url);   // 签名在 URL 里，不用带 cookie
                if (!resp.ok) throw new Error('HTTP ' + resp.status);
            } catch (e) {
                try { ch.port1.postMessage('abort'); } catch (err) { }
                dropBridge();
                throw e;
            }
            // worker 的 pull 只在有消费者时触发
            let sink = document.createElement('iframe');
            sink.hidden = true; sink.src = streamUrl;
            document.body.appendChild(sink);
            // 通道建立后立即交付，数据写入在后台执行
            this._feedSw(resp, ch, bridge, sink);
            return { ok: true };
        },
        async _feedSw(resp, ch, bridge, sink) {
            try {
                let reader = resp.body.getReader(), gated = true;
                for (;;) {
                    let chunk = await reader.read();
                    if (chunk.done) break;
                    ch.port1.postMessage({ chunk: chunk.value });
                    if (!gated) continue;
                    // 无响应时放弃门控，避免整条链路阻塞
                    let got = await Promise.race([
                        new Promise((r) => { ch._ack = () => r(true); }),
                        new Promise((r) => setTimeout(() => r(false), 3000)),
                    ]);
                    ch._ack = null;
                    gated = got;
                }
                ch.port1.postMessage('end');
            } catch (e) {
                try { ch.port1.postMessage('abort'); } catch (err) { }
                try { base.panelNotice('取回中断：' + ((e && e.message) || e), 'error', 9000); } catch (err) { }
            } finally {
                // sink 是浏览器读取数据的入口，删除会中断下载
                setTimeout(() => { try { bridge.remove(); } catch (e) { } }, 60000);
            }
        },
        async _opfsDownload(url, filename, onProgress) {
            let st = (typeof navigator !== 'undefined' && navigator.storage) || null;
            if (!st || typeof st.getDirectory !== 'function') {
                return { ok: false, why: '浏览器不支持临时存储，改用 IDM 或复制链接' };
            }
            let root, tmpName = 'fl-' + Date.now() + '.tmp', fh;
            try {
                root = await st.getDirectory();
                fh = await root.getFileHandle(tmpName, { create: true });
            } catch (e) {
                return { ok: false, why: '临时存储不可用：' + ((e && e.message) || e) };
            }
            let w = null, got = 0, total = 0;
            try {
                let last = 0, saw416 = false;
                // 防止将部分响应误判为完整文件
                const fm = RE_SIZE_F.exec(url);
                const expect = /xunlei\.com/.test(url) && fm ? Number(fm[1]) : 0;
                for (let round = 0; round < 64; round++) {
                    let resp = await fetch(url, got > 0 ? { headers: { Range: 'bytes=' + got + '-' } } : undefined);
                    if (resp.status === 416) { saw416 = true; break; }
                    if (!resp.ok) throw new Error('HTTP ' + resp.status);
                    if (!w) w = await fh.createWritable();
                    let cr = resp.headers.get('content-range') || '';
                    let m = /\/\s*(\d+)\s*$/.exec(cr);
                    if (m) total = Number(m[1]);
                    // 200 的 Content-Length 仅为本次响应长度，窗口链须以链上声明值为准
                    else if (resp.status === 200) total = Math.max(Number(resp.headers.get('content-length') || 0), expect);
                    if (!total) total = expect;
                    // 防止续段错位写入
                    if (got > 0) {
                        if (resp.status === 200) {
                            if (w) await w.close();
                            return { ok: false, why: '服务端忽略续段请求 会重复写入' };
                        }
                        let at = /bytes\s+(\d+)-/i.exec(cr);
                        // Content-Range 不可读时信任 206 响应
                        if (at && Number(at[1]) !== got) {
                            if (w) await w.close();
                            return { ok: false, why: '续段起点不符 预期 ' + got + ' 实际 ' + at[1] };
                        }
                    }
                    let reader = resp.body.getReader(), before = got;
                    for (;;) {
                        let chunk = await reader.read();
                        if (chunk.done) break;
                        got += chunk.value.length;
                        await w.write(chunk.value);
                        let now = Date.now();
                        if (onProgress && now - last > 500) {
                            last = now;
                            onProgress(total > 0 ? Math.min(99, Math.floor(got * 100 / total)) : 0, got);
                        }
                    }
                    if (got === before) break;
                    if (!total) break;
                    if (got >= total) break;
                }
                if (w) await w.close();
                if (saw416) return {
                    ok: false,
                    why: got
                        ? '只取到 ' + base.sizeFormat(got) + (total ? ' / ' + base.sizeFormat(total) : '') + '，剩余部分未取回'
                        : '服务器拒绝读取（HTTP 416），该链接无法读取完整内容',
                };
                if (!got) return { ok: false, why: '链接没有返回任何内容' };
                // 首段 200 的长度仅为本次响应长度
                if (expect && got < expect && (!total || total < expect)) total = expect;
                if (total > 0 && got < total) {
                    return { ok: false, why: '只取到 ' + base.sizeFormat(got) + ' / ' + base.sizeFormat(total) + '，剩余部分未取回' };
                }
                if (onProgress) onProgress(100, got);
                let file = await fh.getFile();
                let a = document.createElement('a');
                let objUrl = URL.createObjectURL(file);
                a.href = objUrl; a.download = filename;
                document.body.appendChild(a); a.click(); a.remove();
                setTimeout(() => URL.revokeObjectURL(objUrl), 60000);
                return { ok: true };
            } catch (e) {
                if (w) { try { await w.close(); } catch (e2) { } }
                // 已收部分字节后失败须报实收字节数
                if (got > 0) {
                    return { ok: false, why: '只取到 ' + base.sizeFormat(got) + (total ? ' / ' + base.sizeFormat(total) : '') + '，剩余部分未取回' };
                }
                return { ok: false, why: (e && e.message) || '取回失败' };
            } finally {
                // blob URL 仍引用该文件，须待浏览器读取完毕再删除，大文件耗时数分钟
                setTimeout(() => { try { root.removeEntry(tmpName).catch(() => { }); } catch (e) { } }, 1800000);
            }
        },
        // 百度 >50MB 直链绑定 UA，浏览器直接导航返回 403，须由脚本携带认证头取回
        _streamDownload(f, onProgress) {
            return new Promise((resolve) => {
                GM_xmlhttpRequest({
                    method: 'GET',
                    url: f.dlink,
                    headers: base._cdnHeaders(f.dlink),
                    responseType: 'blob',
                    onprogress: (r) => { if (r.total > 0 && onProgress) onProgress(Math.floor(r.loaded * 100 / r.total), r.loaded); },
                    onload: (r) => {
                        // 204 表示 IDM 已接管请求，需提示用户以免误判为无响应
                        if (r && r.status === 204) { resolve({ ok: true, by: 'IDM' }); return; }
                        if (!r || r.status < 200 || r.status >= 300 || !r.response) {
                            resolve({ ok: false, why: 'HTTP ' + ((r && r.status) || '?') });
                            return;
                        }
                        const url = URL.createObjectURL(r.response);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = f.filename || 'download';
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                        setTimeout(() => URL.revokeObjectURL(url), 60000);
                        resolve({ ok: true });
                    },
                    onerror: () => resolve({ ok: false, why: '网络错误' }),
                    ontimeout: () => resolve({ ok: false, why: '超时' }),
                });
            });
        },

        // 该容器在 loading 状态下隐藏，须先打开
        tipLoading(text) {
            let el = document.querySelector('.swal2-popup.swal2-loading .swal2-html-container');
            if (!el) return;
            if (!el.dataset.flTip) {
                el.style.cssText += ';display:block !important;margin:14px 0 0;font-size:13px;color:#606266;text-align:center';
                el.dataset.flTip = '1';
            }
            el.textContent = text;
        },
        renderDownloadPanel(files, adapter) {
            base.panelFiles = files;
            base._activeAdapter = adapter;
            base._applyDefaultSelection(); // 先套默认，再画 chips

            const fileRows = files.map((f, i) => {
                const gray = f.isFolder || !f.dlink || !/^https?:\/\//.test(f.dlink);
                let reason = '';
                if (f.isFolder) reason = '文件夹请进入后选择文件';
                else if (f.errText && base._isXunleiShare()) reason = f.errText;
                else if (!f.dlink) reason = '该文件未返回下载链接（可能已失效或被禁止下载）';
                else if (!/^https?:\/\//.test(f.dlink)) reason = f.dlink;
                const linkText = f.dlink && /^https?:\/\//.test(f.dlink) ? f.dlink : reason;
                return `<div class="fl-dl-file-row${gray ? ' fl-dl-gray' : ''}" data-index="${i}">
                    <div class="fl-dl-file-name" title="${base.esc(f.filename)}">${base.esc(f.filename)}</div>
                    <div class="fl-dl-file-size"${f.originSize && f.originSize !== f.rawSize ? ` title="原始文件 ${base.sizeFormat(f.originSize)}"` : ''}>${f.sizeStr || ''}</div>
                    <div class="fl-dl-file-link" title="${base.esc(linkText)}">${base.esc(linkText)}</div>
                    <div class="fl-dl-file-status" data-status-index="${i}"></div>
                </div>`;
            }).join('');

            const dlChips = DOWNLOADERS.map(d => {
                const active = downloadState.downloader === d.id ? ' active' : '';
                return `<div class="fl-dl-chip${active}" data-type="downloader" data-id="${d.id}">${d.name}</div>`;
            }).join('');

            const hasRestored = (files || []).some(f => f.restored);
            const intro = base._isXunleiShare()
                ? (hasRestored
                    ? '已转存文件优先使用个人盘原片，其余小文件优先使用转码流，转码流画质低于原片。<br><b>直链带有效期，获取后请尽快使用。</b>'
                    : '分享页的小文件优先使用转码流，转码流画质低于原片，原片作为备选。<br><b>直链带有效期，获取后请尽快使用。</b>')
                : '未选择下载器时展示全部协议，选择下载器后自动筛选可用协议。<br><b>直链带有效期，获取后请尽快使用。</b>';
            const badCount = files.filter(f => f.isFolder || !f.dlink || !/^https?:\/\//.test(f.dlink)).length;
            const countLine = files.length === 0 ? '' : `<div class="fl-dl-file-count">共 ${files.length} 个文件${badCount ? '，' + badCount + ' 个不可操作' : ''}</div>`;
            const emptyHtml = files.length === 0 ? '<div class="fl-dl-empty"><svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6"/><path d="M9 17h4"/></svg><div class="fl-dl-empty-title">请先在页面中选择文件</div></div>' : `${countLine}<div class="fl-dl-files" id="fl-dl-files">${fileRows}</div>`;

            const html = `<div class="fl-dl-panel">
                <div class="fl-dl-intro">${intro}</div>
                ${emptyHtml}
                <div class="fl-dl-section">
                    <div class="fl-dl-section-label">选择下载器 ${base._defaultBtnHtml()}</div>
                    <div class="fl-dl-chips">${dlChips}</div>
                </div>
                <div class="fl-dl-section">
                    <div class="fl-dl-section-label" id="fl-dl-protocol-label">${base._protocolLabelText()}</div>
                    <div class="fl-dl-chips" id="fl-dl-protocol-chips">${base._protocolChipsHtml()}</div>
                </div>
                <div class="fl-dl-actions">
                    <button class="fl-dl-btn fl-dl-btn-primary listener-dl-execute" disabled>请先选择下载器</button>
                    <button class="fl-dl-btn fl-dl-btn-secondary listener-dl-copy-name">复制文件名</button>
                    <button class="fl-dl-btn fl-dl-btn-secondary listener-dl-copy-link">复制下载链接</button>
                    <button class="fl-dl-btn fl-dl-btn-secondary fl-dl-btn-right listener-open-setting">助手设置</button>
                </div>
                <div class="fl-dl-help">帮助：<a href="https://www.youxiaohou.com/zh-cn/motrix.html" target="_blank" rel="noreferrer noopener">RPC 配置说明</a> · <a href="https://www.youxiaohou.com/zh-cn/curl.html" target="_blank" rel="noreferrer noopener">cURL 使用教程</a> · <a href="https://github.com/Wjavan/FerryLink" target="_blank" rel="noreferrer noopener">项目主页</a></div>
            </div>`;

            Swal.fire({
                title: 'FerryLink 下载助手',
                html, allowOutsideClick: false,
                showCloseButton: true, showConfirmButton: false,
                width: 860,
                padding: '16px 24px 16px',
                customClass: { popup: 'fl-popup' },
            });
            base._updateMainButton();
            base._paintLinkCells();
        },
        renderErrorPanel(errMsg, adapter, okText) {
            base._activeAdapter = adapter;
            base.panelFiles = [];
            Swal.fire({
                title: '获取下载链接失败',
                html: `<div class="fl-dl-panel"><div class="fl-dl-error">${base.esc(errMsg)}<br>${okText ? `<button class="fl-dl-retry listener-dl-confirm">${okText}</button>` : '<button class="fl-dl-retry listener-dl-retry">重试</button>'}</div></div>`,
                allowOutsideClick: false,
                showCloseButton: true, showConfirmButton: false,
                width: 860,
                customClass: { popup: 'fl-popup' },
            });
        },
        _updateMainButton() {
            const $btn = $('.listener-dl-execute');
            if (!$btn.length) return;
            if (downloadState.protocol === 'xdm') base.probeXDM();
            const $panel = $btn.closest('.fl-dl-panel');
            if ($panel[0] && $panel[0].__flBusy) return;
            if (!base.panelFiles || !base.panelFiles.length) { $btn.prop('disabled', true).text('请先在页面中选择文件'); return; }
            if (base._isXunleiShare() && !base.panelFiles.some(f => f.dlink && /^https?:\/\//.test(f.dlink))) { $btn.prop('disabled', true).text('没有可下载的文件'); return; }
            if (!downloadState.downloader) { $btn.prop('disabled', true).text('请先选择下载器'); return; }
            const protos = base._protocolsFor(downloadState.downloader);
            if (!downloadState.protocol && protos.length === 1) {
                downloadState.protocol = protos[0].id;
                $('.fl-dl-chip[data-type="protocol"]').removeClass('active');
                $(`.fl-dl-chip[data-type="protocol"][data-id="${downloadState.protocol}"]`).addClass('active');
            }
            if (!downloadState.protocol) { $btn.prop('disabled', true).text('请先选择下载协议'); return; }
            if (downloadState.protocol === 'transcode'
                && (!base._hasMediaLink() || base._isXunleiShare())) {
                downloadState.protocol = 'http';
                $('.fl-dl-chip[data-type="protocol"]').removeClass('active');
                $('.fl-dl-chip[data-type="protocol"][data-id="http"]').addClass('active');
            }
            // 隐藏 chip 不改变已选协议，须另行回落
            if (downloadState.protocol === 'seg' && base._isXunleiShare()) {
                downloadState.protocol = 'http';
                $('.fl-dl-chip[data-type="protocol"]').removeClass('active');
                $('.fl-dl-chip[data-type="protocol"][data-id="http"]').addClass('active');
            }
            const proto = protos.find(p => p.id === downloadState.protocol);
            if (!proto) { $btn.prop('disabled', true).text('请先选择下载协议'); return; }
            $btn.prop('disabled', false);
            if (proto.btn) $btn.text(proto.btn);
            else if (proto.act === 'nav') $btn.text('开始下载');
            else if (proto.act === 'push') $btn.text('推送下载任务');
            else if (proto.act === 'copy') $btn.text('复制命令');
        },
        _protocolLabelText() {
            return downloadState.downloader ? '可用协议' : '全部协议（选择下载器后自动筛选）';
        },
        // 转码档仅迅雷提供，判据仅保留于此
        _hasMediaLink() {
            return (base.panelFiles || []).some(f => f.mediaLink);
        },
        // 站点受限的协议仅保留此一处判据，chip 与默认值共用
        _protoUsable(p) {
            const isXunlei = /xunlei\.com/.test(String(location && location.host || ''));
            if (p.id === 'seg' && !isXunlei) return false;
            if (p.id === 'transcode' && (!isXunlei || !base._hasMediaLink())) return false;
            // 分享页主链多为窗口链，分段下载将产生错位文件
            if (base._isXunleiShare() && p.id === 'seg') return false;
            // 取链阶段已替换为媒体流，此处保留只会重复请求同一窗口链
            if (base._isXunleiShare() && p.id === 'transcode') return false;
            return true;
        },
        _protoChip(p) {
            if (!base._protoUsable(p)) return '';
            const active = downloadState.protocol === p.id ? ' active' : '';
            return `<div class="fl-dl-chip${active}" data-type="protocol" data-id="${p.id}" title="${base.esc(PROTO_TITLES[p.id] || '')}">${p.name}</div>`;
        },
        _protocolChipsHtml() {
            if (!downloadState.downloader) {
                return ALL_PROTOCOLS.map(g => `
                    <div class="fl-dl-proto-group">
                        <div class="fl-dl-proto-group-label">${g.label}</div>
                        <div class="fl-dl-chips">${g.items.map(p => base._protoChip(p)).join('')}</div>
                    </div>`).join('');
            }
            return base._protocolsFor(downloadState.downloader).map(p => base._protoChip(p)).filter(Boolean).join('');
        },
        // 落选提示仅在多选时显示
        _paintLinkCells() {
            const useMedia = downloadState.protocol === 'transcode' && base._hasMediaLink();
            const missTip = useMedia && (base.panelFiles || []).length > 1;
            (base.panelFiles || []).forEach((f, i) => {
                const url = (useMedia ? f.mediaLink : f.dlink) || '';
                const ok = /^https?:\/\//.test(url);
                const reason = f.errText && base._isXunleiShare() ? f.errText : '';
                const text = ok ? url : (f.isFolder ? '文件夹请进入后选择文件'
                    : (reason || (missTip ? '该文件没有转码档' : (url || '该文件未返回下载链接（可能已失效或被禁止下载）'))));
                const $row = $('.fl-dl-file-row[data-index="' + i + '"]');
                $row.toggleClass('fl-dl-gray', !!f.isFolder || !ok);
                $row.children('.fl-dl-file-link').text(text).attr('title', text);
            });
        },
        _updateProtocolChips() {
            const $c = $('#fl-dl-protocol-chips');
            if (!$c.length) return;
            $('#fl-dl-protocol-label').text(base._protocolLabelText());
            $c.html(base._protocolChipsHtml());
            base._paintLinkCells();
            base._syncDefaultBtn();
        },
        _shareBlocked(f) {
            if (!f || f.isFolder) return false;
            if (!f.dlink || !/^https?:\/\//.test(f.dlink)) return true;
            const m = RE_SIZE_F.exec(f.dlink);
            const total = m ? Number(m[1]) : (+f.rawSize || 0);
            return total > 0 && base._readableBytes(f.dlink, total) < total;
        },
        async _showShareBlocked(files) {
            const rows = files.map(f => {
                const why = f.errText || (f.isFolder ? '文件夹请进入后选择文件'
                    : '无法完整读取，保存到网盘后即可下载完整文件');
                return '<div class="fl-cut-row"><span class="fl-cut-name" title="' + base.esc(f.filename) + '">' + base.esc(f.filename)
                    + '<br><small>' + base.esc(why) + '</small></span>'
                    + '<span class="fl-cut-size">' + base.sizeFormat(f.rawSize || 0) + '</span></div>';
            }).join('');
            await Swal.fire({
                title: '下列文件无法完整下载',
                html: '<div class="fl-cut-list">' + rows + '</div>',
                width: 560,
                customClass: { popup: 'fl-popup fl-cut-popup' },
                confirmButtonText: '确认',
                allowOutsideClick: false,
                allowEscapeKey: false,
            });
        },
        async executeAction(files, adapter) {
            if (!downloadState.downloader || !downloadState.protocol) return;
            const protos = base._protocolsFor(downloadState.downloader);
            const proto = protos.find(p => p.id === downloadState.protocol);
            if (!proto) return;
            // 仅替换地址不更换通道，执行器仅识别 dlink
            if (proto.id === 'transcode') {
                const usable = files.filter(f => !f.isFolder && f.mediaLink && /^https?:\/\//.test(f.mediaLink));
                const skipped = files.filter(f => !f.isFolder).length - usable.length;
                if (skipped > 0) base.panelNotice(skipped + ' 个文件没有转码档，已跳过', 'warning');
                if (!usable.length) return;
                files = usable.map(f => ({ ...f, dlink: f.mediaLink }));
            }
            const valid = files.filter(f => !f.isFolder && f.dlink && /^https?:\/\//.test(f.dlink));
            if (!valid.length) { base.panelNotice('没有可操作的文件', 'warning'); return; }
            // 50MB 预扫描仅适用于浏览器下载与 aria2c
            const over = (proto.act === 'nav' || proto.id === 'aria2c') ? valid.filter(f => base._isBigBaiduLink(f)) : [];
            if (over.length) {
                const list = over.map(f => base.esc(f.filename) + '（' + base.sizeFormat(f.rawSize) + '）').join('<br>');
                const tip = proto.act === 'nav'
                    ? '<br><br>这些文件会由脚本带认证头取回（进度显示在对应那一行）；失败时请改用 IDM / Aria2 / curl'
                    : '<br><br>命令行下载需携带认证头（脚本已自动附加）';
                const r = await Swal.fire({
                    title: '文件超过 50MB',
                    html: '以下文件超过 50MB，浏览器自带下载会被服务器 403 拒绝：<br>' + list + tip,
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonText: '继续下载',
                    cancelButtonText: '重新选择',
                });
                base.renderDownloadPanel(base.panelFiles || [], base._activeAdapter);
                if (!r.isConfirmed) return;
            }
            const $panel = $('.listener-dl-execute').closest('.fl-dl-panel');
            if ($panel[0]) $panel[0].__flBusy = true;
            try {
                if (proto.act === 'nav') await base._executeNav(valid, adapter, proto);
                else if (proto.act === 'push') await base._executePush(valid, adapter);
                else if (proto.act === 'copy') await base._executeCopy(valid, adapter);
            } catch (e) {
                if ($panel[0]) $panel[0].__flBusy = false;
                const $b = $panel.find('.listener-dl-execute');
                $b.text('').prop('disabled', true);
                base._updateMainButton();
            } finally {
                if ($panel[0]) $panel[0].__flBusy = false;
            }
        },
        async _executeNav(files, adapter, proto) {
            const $btn = $('.listener-dl-execute');
            const $scope = $btn.closest('.fl-dl-panel');
            const uiAlive = () => $scope[0] && $scope[0].isConnected;
            if (files.length > 5) base.panelNotice('共 ' + files.length + ' 个文件，逐个触发中…如遇拦截可改用推送/复制', 'info');
            $btn.text('正在逐个触发 ' + files.length + ' 个下载…').prop('disabled', true);
            let ok = 0, fail = 0;
            for (let i = 0; i < files.length; i++) {
                const f = files[i];
                const $st = $scope.find('.fl-dl-file-status[data-status-index="' + f._idx + '"]');
                if (base._isBigBaiduLink(f)) {
                    const bar = base._paintBar($st, '下载中');
                    bar.paint(0);
                    const r = await base._streamDownload(f, bar.paint);
                    bar.done();
                    if (r.ok) {
                        ok++;
                        $st.html(MARK_OK);
                        if (r.by) base.panelNotice('已成功唤起 ' + r.by + '，请查看 ' + r.by + ' 下载框！', 'success');
                    } else {
                        fail++;
                        $st.html(MARK_NO);
                        base.panelNotice('下载失败：' + r.why + '。大文件请用 IDM/Aria2/cURL。', 'error');
                    }
                } else if (proto && proto.id === 'seg' && base._useSegDownload(f)) {
                    const bar = base._paintBar($st, '多链下载');
                    bar.paint(0);
                    const r = await base._segDownload(f, bar.paint);
                    bar.done();
                    if (r.ok) {
                        ok++; $st.html(MARK_OK);
                        base.panelNotice('已下载 ' + f.filename + '（' + base.sizeFormat(f.rawSize || 0) + '）', 'success', 5000);
                    } else { fail++; $st.html(MARK_NO); base.panelNotice('多链下载失败：' + r.why, 'error'); }
                } else {
                    const showBar = base._isWindowShareChain(f.dlink, f.restored);
                    const bar = showBar ? base._paintBar($st, '下载中') : null;
                    const r = await base.iframeDownload(f.dlink, f.filename, bar ? bar.paint : undefined, f.restored, f.altLink);
                    if (bar) bar.done();
                    if (r === true || (r && r.ok)) { ok++; $st.html(MARK_OK); }
                    else { fail++; $st.html(MARK_NO); if (r && r.why) base.panelNotice('下载失败：' + r.why, 'error', 9000); }
                }
                if (i < files.length - 1) await base.sleep(800);
            }
            $btn.text('下载完成：成功 ' + ok + '，失败 ' + fail);
            setTimeout(() => { if (uiAlive()) base._updateMainButton(); }, 4000);
        },
        // 进度绘制于「链接」格：两个下载路径共用，勿重复实现
        _paintBar($st, label) {
            const $bar = $st.siblings('.fl-dl-file-link');
            const linkText = $bar.text();
            const dark = $(document.body).hasClass('fl-dark');
            const track = dark ? '#3f4041' : '#eef0f2';
            let lastPaint = 0, lastLoaded = 0, lastT = 0, spd = 0;
            const t0 = Date.now();
            const fmt = (p) => (p >= 100 ? '100' : p.toFixed(1));
            return {
                paint: (pct, loaded) => {
                    const now = Date.now();
                    // 每 500ms 刷新一帧以避免闪烁；速度按 1 秒增量计算
                    if (pct !== 0 && pct !== 100 && now - lastPaint < 500) return;
                    lastPaint = now;
                    if (typeof loaded === 'number' && loaded > 0) {
                        const dt = (now - lastT) / 1000;
                        if (lastT && dt >= 1) {
                            spd = Math.max(0, (loaded - lastLoaded) / dt);
                            lastLoaded = loaded; lastT = now;
                        } else if (!lastT) {
                            const sec = (now - t0) / 1000;
                            lastLoaded = loaded; lastT = now;
                            if (sec > 0.5) spd = loaded / sec;
                        }
                    }
                    $bar.css({
                        borderRadius: '8px', textAlign: 'center', fontFamily: 'inherit',
                        background: 'linear-gradient(to right, ' + (color || '#09AAFF') + ' ' + pct + '%, ' + track + ' ' + pct + '%)',
                        color: pct > 50 ? '#fff' : (dark ? '#e8eaed' : '#606266'),
                    }).text(label + ' ' + fmt(pct) + '%' + (spd > 0 ? ' · ' + base.sizeFormat(spd) + '/s' : ''));
                },
                done: () => $bar.removeAttr('style').text(linkText),
            };
        },
        // 仅迅雷支持叠加：城通单连接已满速，多路实测无提升
        _useSegDownload(f) {
            return /xunlei\.com/.test(location.host) && !!f.dlink;
        },
        // 多连接下载：服务端按连接限速，多连接可线性叠加
        _segDownload(f, onProgress) {
            const THREAD = 4;                       // 并发连接数，再多会被服务端拒
            const CHUNK = 4 * 1024 * 1024;          // 每次请求 4MB：太大就撞超时，太小请求头开销高
            const WORK_TIMEOUT = 60000;             // 连续 60s 无进展就放弃该块
            const total = f.rawSize || 0;
            const headers = base._cdnHeaders(f.dlink);
            const got = {};
            const done = [];
            let finished = 0;
            const t0 = Date.now();
            const report = () => {
                let sum = finished;
                for (const k in got) sum += got[k];
                if (onProgress && total > 0) onProgress(Math.min(99.9, sum * 100 / total), sum);
            };
            const reqs = new Map();              // 在途请求，看门狗判定慢就全掐掉
            const abortOne = (idx) => { const rq = reqs.get(idx); if (rq) { try { rq.abort(); } catch (e) { } } };
            const abortAll = () => { reqs.forEach(r => { try { r.abort(); } catch (e) { } }); reqs.clear(); };
            let slowAbort = false;
            const fire = (idx, start, end) => new Promise((resolve) => {
                let timer = null, settled = false;
                const finish = (v) => {
                    settled = true;
                    if (timer) clearTimeout(timer);
                    reqs.delete(idx);
                    resolve(v);
                };
                const arm = () => {
                    if (settled) return;
                    if (timer) clearTimeout(timer);
                    timer = setTimeout(() => {
                        abortOne(idx);
                        finish({ ok: false, why: '超时' });
                    }, WORK_TIMEOUT);
                };
                arm();
                reqs.set(idx, GM_xmlhttpRequest({
                    method: 'GET',
                    url: f.dlink,
                    headers: Object.assign({ Range: 'bytes=' + start + '-' + end }, headers),
                    responseType: 'arraybuffer',
                    onprogress: (r) => {
                        if (r && r.loaded) { got[idx] = r.loaded; arm(); report(); }
                    },
                    onload: (r) => {
                        const want = end - start + 1;
                        // 长度与起点均匹配方可确认该分块，短读拼入将产生损坏文件
                        const len = (r.response && (r.response.byteLength !== undefined ? r.response.byteLength : r.response.length)) || 0;
                        const cr = /content-range:\s*bytes\s+(\d+)-(\d+)\/(\d+|\*)/i.exec(r.responseHeaders || '');
                        // 缺少 Content-Range 时，仅当该分块即整个文件才能确认偏移
                        const at = cr
                            ? (Number(cr[1]) === start && Number(cr[2]) === end && (cr[3] === '*' || Number(cr[3]) === total))
                            : (start === 0 && len === total);
                        if (r.status === 206 && len === want && at) {
                            got[idx] = len; report(); finish({ ok: true, buf: r.response });
                        } else if (r.status === 206 && len !== want) {
                            finish({ ok: false, why: '分块长度不符（实收 ' + len + '，预期 ' + want + '）' });
                        } else if (r.status === 206) {
                            finish({ ok: false, why: '分块起点不符（' + (cr ? cr[1] : '?') + '，预期 ' + start + '）' });
                        } else if (r.status === 200 && start === 0 && want === total && len === total) {
                            got[idx] = want; report(); finish({ ok: true, buf: r.response });   // 200 只有单块文件能证偏移
                        } else if (r.status === 200) {
                            finish({ ok: false, why: '服务器不支持分段（返回整个文件）' });
                        } else finish({ ok: false, why: 'HTTP ' + r.status });
                    },
                    onerror: () => finish({ ok: false, why: '网络错误' }),
                    ontimeout: () => finish({ ok: false, why: '超时' }),
                }));
            });
            return (async () => {
                if (!total) return { ok: false, why: '取不到文件大小' };
                const dm = RE_SIZE_F.exec(f.dlink || '');
                const declared = dm ? Number(dm[1]) : total;
                const cut = base._readableBytes(f.dlink, declared);
                if (cut > 0 && cut < declared) return { ok: false, why: '这条链只放出 ' + base.sizeFormat(cut) + '，无法下载，请改用 HTTP 直链' };
                const chunks = [];
                for (let off = 0; off < total; off += CHUNK) {
                    chunks.push({ start: off, end: Math.min(off + CHUNK, total) - 1 });
                }
                let next = 0, fail = 0;
                const watchdog = setInterval(() => {
                    const sec = (Date.now() - t0) / 1000;
                    if (sec < 60) return;
                    const sum = finished + Object.keys(got).reduce((a, k) => a + got[k], 0);
                    const rate = sum / 1024 / sec;
                    if (rate < 60) {
                        slowAbort = true; abortAll();
                        clearInterval(watchdog);
                    }
                }, 10000);
                const worker = async (idx) => {
                    while (next < chunks.length) {
                        if (slowAbort || fail >= 6) return;
                        const me = next++;
                        const c = chunks[me];
                        let r = null;
                        for (let t = 0; t < 3; t++) {
                            if (slowAbort) return;
                            got[idx] = 0;
                            r = await fire(idx, c.start, c.end);
                            if (r.ok && r.buf) break;
                            // 503 表示服务端连接数过多，退避时间应长于普通错误
                            const wait = /503/.test(r.why || '') ? 2000 * (t + 1) : 500 * (t + 1);
                            await base.sleep(wait);
                        }
                        if (!r || !r.ok || !r.buf || r.buf.byteLength !== c.end - c.start + 1) { fail++; got[idx] = 0; return; }
                        done[me] = r.buf; finished += r.buf.byteLength; delete got[idx]; report();
                    }
                };
                await Promise.all(Array.from({ length: Math.min(THREAD, chunks.length) }, (_, i) => worker(i)));
                clearInterval(watchdog);
                if (slowAbort) return { ok: false, why: '节点速度过低，已停止' };
                const missing = chunks.findIndex((c, i) => !done[i]);
                if (missing >= 0) return { ok: false, why: fail ? '部分分块失败' : '有分块未完成' };
                if (onProgress) onProgress(100, total);
                const url = URL.createObjectURL(new Blob(done));
                const a = document.createElement('a');
                a.href = url;
                a.download = f.filename || 'download';
                document.body.appendChild(a);
                a.click();
                a.remove();
                setTimeout(() => URL.revokeObjectURL(url), 120000);
                return { ok: true };
            })();
        },
        async _executePush(files, adapter) {
            const $btn = $('.listener-dl-execute');
            if (!$btn.length) return;
            const $scope = $btn.closest('.fl-dl-panel');
            const alive = () => $scope[0] && $scope[0].isConnected;
            const pid = downloadState.protocol;
            if (pid === 'idm') {
                $btn.text('正在推送 ' + files.length + ' 个任务至 IDM…').prop('disabled', true);
                let ok = 0, fail = 0, rejected = '', stopped = false, noCid = false, httpStatus = '';
                for (let f of files) {
                    const $cell = $scope.find('.fl-dl-file-status[data-status-index="' + f._idx + '"]');
                    let r;
                    try {
                        r = stopped ? { ok: false, kind: 'noreply' } : await base.sendLinkToIDM(f.dlink, f.filename, f.rawSize || 0, base._cdnHeaders(f.dlink));
                    } catch (e) {
                        r = { ok: false, kind: 'error' };
                    }
                    if (r.ok) { ok++; $cell.html(MARK_OK); continue; }
                    fail++; $cell.html(MARK_NO);
                    if (r.kind === 'reject') rejected = r.state;
                    if (r.kind === 'http') httpStatus = r.status || '';
                    // 编号无活动连接或无回执：整批停止，避免误报拒收
                    if (r.kind === 'nocid' || r.kind === 'noreply') { rejected = ''; stopped = true; noCid = noCid || r.kind === 'nocid'; }
                }
                $btn.text('推送完成：成功 ' + ok + '，失败 ' + fail);
                if (fail > 0) {
                    const why = ok === 0 && noCid ? 'IDM 编号 ' + base._idmId() + ' 没有连接，请打开装有 IDM 插件的浏览器'
                        : ok === 0 && httpStatus ? 'IDM 接口返回 HTTP ' + httpStatus
                        : rejected ? 'IDM 拒收任务（状态 ' + rejected + '），请反馈脚本版本'
                        : ok > 0 ? '已推送 ' + ok + ' 个，' + fail + ' 个未完成，可重试'
                        : 'IDM 未响应，请检查 IDM 浏览器插件是否启用';
                    base.panelNotice(why, ok > 0 ? 'warning' : 'error');
                } else if (ok > 0) base.panelNotice('已推送至 IDM', 'success');
                setTimeout(() => { if (alive()) base._updateMainButton(); }, 4000);
            } else if (pid === 'xdm') {
                $btn.text('正在推送 ' + files.length + ' 个任务至 XDM…').prop('disabled', true);
                let ok = 0, fail = 0, wait = 0, httpStatus = '', stopped = false, failedLinks = [];
                for (let f of files) {
                    const $cell = $scope.find('.fl-dl-file-status[data-status-index="' + f._idx + '"]');
                    let r;
                    try {
                        r = stopped ? { ok: false, kind: 'down', why: 'XDM 未响应' }
                            : await base.sendLinkToXDM(f.dlink, f.filename, f.rawSize || 0, base._cdnHeaders(f.dlink));
                    } catch (e) {
                        r = { ok: false, kind: 'error', why: (e && e.message) || '推送异常' };
                    }
                    if (r.ok) { ok++; $cell.html(MARK_OK); continue; }
                    // 超时仅说明未收到回执，任务可能已入队，不能判定为失败
                    if (r.kind === 'timeout') { wait++; $cell.html('?'); base._markFailWithReason($cell, r.why); continue; }
                    fail++;
                    $cell.html(MARK_NO);
                    if (r.why) base._markFailWithReason($cell, r.why);
                    if (r.kind === 'http') httpStatus = r.status || '';
                    if (r.kind === 'down') {
                        stopped = true;
                        if (f.dlink) failedLinks.push(f.dlink);
                    }
                }
                $btn.text('推送完成：成功 ' + ok + '，失败 ' + fail + (wait ? '，超时 ' + wait : ''));
                if (fail > 0) {
                    let why = stopped ? 'XDM 未响应，请在浏览器弹窗中允许打开 XDM 后重试'
                        : httpStatus ? 'XDM 拒绝任务（HTTP ' + httpStatus + '），请确认 XDM 版本'
                        : 'XDM 推送失败';
                    if (stopped && failedLinks.length) {
                        base.setClipboard(failedLinks.join('\n'));
                        why += '；下载链接已复制';
                    }
                    base.panelNotice(why, ok > 0 ? 'warning' : 'error');
                } else if (wait > 0) {
                    base.panelNotice('XDM 响应超时，任务可能已提交，请检查下载列表', 'warning');
                } else if (ok > 0) {
                    base.panelNotice('已推送至 XDM', 'success');
                }
                setTimeout(() => { if (alive()) base._updateMainButton(); }, 4000);
            } else if (pid === 'rpc') {
                const d = base.getValue('setting_rpc_domain'), p = base.getValue('setting_rpc_port'), pa = base.getValue('setting_rpc_path');
                if (!d || !p || !pa) { base.showRPCSetting(false); return; }
                $btn.text('正在推送 ' + files.length + ' 个任务至 RPC…').prop('disabled', true);
                const dirErr = base.rpcDir(base.getValue('setting_rpc_dir')).err;
                let ok = 0, fail = 0;
                for (let f of files) {
                    const $cell = $scope.find('.fl-dl-file-status[data-status-index="' + f._idx + '"]');
                    base._lastNotice = '';
                    const r = await adapter.sendLinkToRPC(f.filename, f.dlink);
                    if (r === 'success') { ok++; $cell.html(MARK_OK); }
                    else { fail++; $cell.html(MARK_NO); base._markFailWithReason($cell, base._lastNotice); }
                }
                $btn.text('推送完成：成功 ' + ok + '，失败 ' + fail);
                const dirNote = dirErr ? '；' + dirErr : '';
                if (fail > 0) {
                    const reason = files.length === 1 ? base._lastNotice || '推送失败' : '部分文件推送失败，原因见各行说明';
                    base.panelNotice(reason + dirNote, 'error');
                } else if (ok > 0) base.panelNotice('已通过 RPC 推送 ' + ok + ' 个任务，进度请看下载器' + dirNote, dirErr ? undefined : 'success');
                setTimeout(() => { if (alive()) base._updateMainButton(); }, 4000);
            } else if (pid === 'bc-rpc') {
                // 探活超时限制为 2s，保留激活窗口
                $btn.text('正在推送 ' + files.length + ' 个任务至 BitComet…').prop('disabled', true);
                const remote = await Promise.race([
                    base.testBitcometConnection(true),
                    base.sleep(2000).then(() => false),
                ]);
                if (!remote) { base._launchBC(files, adapter, $scope); return; }
                let ok = 0, fail = 0;
                for (let f of files) {
                    const $cell = $scope.find('.fl-dl-file-status[data-status-index="' + f._idx + '"]');
                    base._lastNotice = '';
                    const r = await base.sendLinkToBitcomet(f.filename, f.dlink, base._cdnHeaders(f.dlink));
                    if (r === 'success') { ok++; $cell.html(MARK_OK); }
                    else { fail++; $cell.html(MARK_NO); base._markFailWithReason($cell, base._lastNotice); }
                }
                $btn.text('推送完成：成功 ' + ok + '，失败 ' + fail);
                if (ok > 0) base.panelNotice('已推送至 BitComet', 'success');
                setTimeout(() => { if (alive()) base._updateMainButton(); }, 4000);
            }
        },
        _markFailWithReason($cell, why) {
            const text = why || '推送失败（未返回原因）';
            $cell.siblings('.fl-dl-file-link').text(text).attr('title', text);
        },
        _launchBC(files, adapter, $scope) {
            const $btn = $scope.find('.listener-dl-execute');
            const alive = () => $scope[0] && $scope[0].isConnected;
            if (!adapter) return;
            let ok = 0, fail = 0, delay = 0;
            files.forEach((f, i) => {
                const idx = (f._idx != null) ? f._idx : i;
                let b = '';
                try { b = adapter.convertLinkToBC(f.dlink, f.filename, panInfo.ua || navigator.userAgent); } catch (e) { b = ''; }
                if (typeof b === 'object') b = b.link || '';
                const url = decodeURIComponent(b || '');
                const $cell = $scope.find('.fl-dl-file-status[data-status-index="' + idx + '"]');
                if (!/^bc:\/\//i.test(url)) { fail++; $cell.html(MARK_NO); return; }
                setTimeout(() => {
                    const a = document.createElement('a');
                    a.href = url;
                    a.style.display = 'none';
                    document.body.appendChild(a);
                    a.click();
                    setTimeout(() => a.remove(), 0);
                }, delay);
                delay += 600;   // 多个任务错开，避免连续导航被浏览器合并/丢弃
                ok++;
                $cell.html(MARK_OK);
            });
            $btn.text('推送成功：成功 ' + ok + '，失败 ' + fail);
            if (fail > 0) base.panelNotice('调起失败 ' + fail + ' 个：bc:// 地址生成失败', 'error');
            setTimeout(() => { if (alive()) base._updateMainButton(); }, 4000);
        },
        async _executeCopy(files, adapter) {
            const $btn = $('.listener-dl-execute');
            const $scope = $btn.closest('.fl-dl-panel');
            $btn.text('正在生成命令…').prop('disabled', true);
            const pid = downloadState.protocol;
            let parts = [];
            for (let f of files) {
                let cmd = '';
                if (pid === 'aria2c') {
                    let a = adapter.convertLinkToAria(f.dlink, f.filename, panInfo.ua || navigator.userAgent);
                    if (typeof a === 'object') a = encodeURIComponent(a.link || a.text || '');
                    cmd = decodeURIComponent(a);
                } else if (pid === 'curl') {
                    let c = adapter.convertLinkToCurl(f.dlink, f.filename, panInfo.ua || navigator.userAgent);
                    if (typeof c === 'object') c = encodeURIComponent(c.link || '');
                    cmd = decodeURIComponent(c);
                } else if (pid === 'bc') {
                    let b = adapter.convertLinkToBC(f.dlink, f.filename, panInfo.ua || navigator.userAgent);
                    if (typeof b === 'object') b = encodeURIComponent(b.link || '');
                    cmd = decodeURIComponent(b);
                } else {
                    cmd = f.dlink;   // XDown 等：复制原始直链
                }
                parts.push(cmd);
                $scope.find('.fl-dl-file-status[data-status-index="' + f._idx + '"]').html(MARK_OK);
            }
            base.setClipboard(parts.join('\n'));
            $btn.text('复制完成：成功 ' + parts.length + '，失败 0');
            setTimeout(() => { if ($scope[0] && $scope[0].isConnected) base._updateMainButton(); }, 4000);
        },


        standHeaders(headers = {}, addDefault = false) {
            if (!headers) return {};
            if (typeof headers === 'string') {
                const raw = {};
                headers.split(/[\r\n]+/).forEach(line => {
                    if (!line.trim() || !line.includes(':')) return;
                    const [key, ...rest] = line.split(':');
                    raw[key.trim().toLowerCase()] = rest.join(':').trim();
                });
                headers = raw;
            }
            let out = {};
            for (let key in headers) {
                const value = typeof headers[key] === 'object' ? JSON.stringify(headers[key]) : String(headers[key]);
                if (!value) continue;
                out[key.toLowerCase().split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('-')] = value;
            }
            if (addDefault) return out;
            return {
                "Cache-Control": "no-cache",
                "Pragma": "no-cache",
                "User-Agent": navigator.userAgent,
                "Referer": `${location.origin}/`,
                ...out
            };
        },
                _isBigBaiduLink(f) {
                    return /d\.pcs\.baidu\.com/.test(f.dlink || '') && (f.rawSize || 0) > 50 * 1024 * 1024;
                },
                _cdnHeaders(link) {
                    const h = {};
                    if (driveHdrs[link]) Object.assign(h, driveHdrs[link]);
                    // 按主机名判断，防止子串冒充；UA 正常发送，Cookie 仅经 https 传输
                    let host = '', secure = false;
                    try { const u = new URL(link); host = u.hostname.toLowerCase(); secure = u.protocol === 'https:'; } catch (e) { }
                    const onHost = (d) => host === d || host.endsWith('.' + d);
                    if (onHost('d.pcs.baidu.com')) h['User-Agent'] = 'pan.baidu.com';
                    if (onHost('xunlei.com')) {
                        const xc = xunlei && xunlei._getAuthCookie ? xunlei._getAuthCookie() : '';
                        if (xc && secure) h['Cookie'] = xc;
                    }
                    if (onHost('quark.cn')) {
                        h['User-Agent'] = LOCAL_CONFIG.quark.ua;
                        if (secure) h['Cookie'] = String(document.cookie);
                    }
                    return h;
                },
                // bc:// 参数名依官方文档：url / refer / cookie / user_agent；写作 referrer 时客户端不识别
                _bc(link, filename, headers) {
                    const h = this.standHeaders(headers, true);
                    const p = [`url=${encodeURIComponent(link)}`];
                    if (h['Referer']) p.push('refer=' + encodeURIComponent(h['Referer']));
                    if (h['User-Agent']) p.push('user_agent=' + encodeURIComponent(h['User-Agent']));
                    if (h['Cookie']) p.push('cookie=' + encodeURIComponent(h['Cookie']));
                    return encodeURIComponent(`bc://http/${this.e(`AA/${encodeURIComponent(filename)}/?${p.join('&')}ZZ`)}`);
                },
                async sendLinkToBitcomet(filename, link, headers) {
                    const domain = base.getValue('setting_bitcomet_domain');
                    const port = base.getValue('setting_bitcomet_port');
                    const path = base.getValue('setting_bitcomet_path');
                    const user = base.getValue('setting_bitcomet_user');
                    const pass = base.getValue('setting_bitcomet_pass');
                    const dir = base.getValue('setting_bitcomet_dir') || '';
                    const remote = base.getValue('setting_bitcomet_remote');
                    if (!base.validRpcDomain(domain) && !(remote && base.validRemoteHost(domain))) {
                        base.panelNotice(remote
                            ? 'BitComet 服务器地址无效，远程地址需带 http 或 https 协议且只填到域名或 IP'
                            : 'BitComet 服务器地址无效，仅允许本机或内网地址', 'error');
                        return 'fail';
                    }
                    const pErr = base.localPartError(port, path);
                    if (pErr) { base.panelNotice('BitComet ' + pErr, 'error'); return 'fail'; }
                    const url = domain + ':' + port + path;
                    const origin = domain + ':' + port;   // BitComet 面板自身的 origin
                    headers = this.standHeaders(headers);
                    const data = new URLSearchParams();
                    data.set('url', link);
                    if (dir) data.set('save_path', dir);
                    data.set('file_name', filename);
                    data.set('connection', '200');
                    for (const [k, v] of Object.entries(headers)) {
                        const key = k.toLowerCase();
                        if (key === 'referer') data.set('referrer', v);
                        else if (key === 'user-agent') data.set('user_agent', v);
                        else if (key === 'cookie') data.set('cookie', v);
                    }
                    try {
                        const res = await this.post(url, data.toString(), {
                            'Authorization': 'Basic ' + this.e(user + ':' + pass),
                            'Content-Type': 'application/x-www-form-urlencoded',
                            'Cache-Control': 'max-age=0',
                            'Origin': origin,
                            'Referer': origin + '/panel/task_add_httpftp',
                            'User-Agent': navigator.userAgent,
                        }, 'text');
                        if (res && String(res).includes('Add task failed!')) {
                            base.panelNotice('BitComet 添加任务失败', 'error');
                            return 'fail';
                        }
                        return 'success';
                    } catch (e) {
                        base.panelNotice('无法连接 BitComet（' + domain + ':' + port + '）' + (e && e.message ? '：' + e.message : ''), 'error');
                        return 'fail';
                    }
                },
        async sendLinkToIDM(link, filename, filesize, headers = {}) {
            const list = base.settingChoice('setting_idm_rpc') || [];
            const rpc = list.find(i => i && i.default) || list[0] || { id: '1' };
            if (!this.sendLinkToIDM.lock) this.sendLinkToIDM.lock = Promise.resolve();
            const run = this.sendLinkToIDM.lock.then(async () => {
                headers = this.standHeaders(headers);
                if (!this.sendLinkToIDM.seq) this.sendLinkToIDM.seq = 1;
                const seq = this.sendLinkToIDM.seq;
                const time = Date.now();
                // IDM 监听 127.0.0.1:1001，属本机接口，不涉及跨域
                const url = `http://127.0.0.1:1001/client/${encodeURIComponent(rpc.id)}?seq=${seq}`;
                const ext = base.getExtension(filename);
                // IDM 头部解析严格，缺少结尾换行将导致整块被拒
                const headersText = Object.entries(headers).map(([k, v]) => `${k}: ${v}`).join('\n') + '\n';
                // 长度前缀为字节数，文件名长度以 Blob().size 计算
                const format = (key, val) => {
                    if (val === undefined || val === null) return '';
                    const str = String(val);
                    return `${key}=${new Blob([str]).size}:${str}`;
                };
                const fields = [
                    format(4, ext),
                    format(6, link),
                    format(7, location.origin),
                    format(11, headersText),
                    format(100, filename),
                    format(122, 4)
                ];
                // 信封格式无文档，按从左至右顺序解析
                const data = `MSG#${seq}#13#1#10241:${seq + 1000}:0:${time}:0:1:2:${filesize || 0}:0,${fields.join(',')};`;

                const raw = await new Promise((resolve) => {
                    GM_xmlhttpRequest({
                        method: "POST", url, data,
                        headers: { "Content-Type": "text/plain" },
                        // 关闭 withCredentials 将返回 403
                        withCredentials: true,
                        timeout: 15000,
                        onload: (r) => resolve({ status: r.status, text: r.responseText || r.response || '' }),
                        ontimeout: () => resolve(null),
                        onerror: () => resolve(null),
                    });
                });
                this.sendLinkToIDM.seq++;
                // 仅识别报文末尾的 3;：头部无文档，扩展亦不读取
                const body = raw ? String(raw.text).trim() : '';
                if (raw && raw.status === 200 && /:3;$/.test(body)) return { ok: true };
                // 404：编号无活动连接；无响应：接口未回执
                if (raw && raw.status === 404) return { ok: false, kind: 'nocid' };
                if (!raw) return { ok: false, kind: 'noreply' };
                if (raw.status !== 200) return { ok: false, kind: 'http', status: raw.status };
                return { ok: false, kind: 'reject', state: (/:(\d+);$/.exec(body) || [])[1] || '未知' };
            });
            // 单次异常不得影响后续推送
            return this.sendLinkToIDM.lock = run.catch((e) => {
                return { ok: false, kind: 'error' };
            });
        },

        launchXDM() {
            const now = Date.now();
            if (this._xdmLaunchAt && now - this._xdmLaunchAt < 10000) return;
            this._xdmLaunchAt = now;
            // 通过已注册的 xdm-app:// 协议调起本机程序
            window.open('xdm-app://launch', '_blank', 'noopener');
        },

        waitXDMReady(timeout) {
            const deadline = Date.now() + timeout;
            return new Promise((resolve) => {
                const retry = () => {
                    if (Date.now() >= deadline) { resolve(false); return; }
                    setTimeout(check, 500);
                };
                const check = () => {
                    GM_xmlhttpRequest({
                        method: 'GET',
                        url: 'http://127.0.0.1:8597/sync',
                        headers: { 'X-XDM-Extension': 'chrome/3.6' },
                        timeout: 1000,
                        onload: (r) => {
                            if (r.status >= 200 && r.status < 300) {
                                this._xdmDown = false;
                                resolve(true);
                                return;
                            }
                            retry();
                        },
                        ontimeout: retry,
                        onerror: retry
                    });
                };
                check();
            });
        },

        probeXDM() {
            const now = Date.now();
            if (this._xdmProbeAt && now - this._xdmProbeAt < 5000) return;
            this._xdmProbeAt = now;
            GM_xmlhttpRequest({
                method: 'GET',
                url: 'http://127.0.0.1:8597/sync',
                headers: { 'X-XDM-Extension': 'chrome/3.6' },
                timeout: 1500,
                onload: (r) => { this._xdmDown = !(r.status >= 200 && r.status < 300); },
                ontimeout: () => { this._xdmDown = true; },
                onerror: () => { this._xdmDown = true; }
            });
        },

        async sendLinkToXDM(link, filename, filesize, headers = {}) {
            if (!/^https?:\/\//i.test(link || '')) {
                return { ok: false, kind: 'http', why: '没有有效的 HTTP 下载地址' };
            }
            headers = this.standHeaders(headers);
            let cookie = '';
            const requestHeaders = {};
            for (const [key, value] of Object.entries(headers)) {
                if (!value) continue;
                if (key.toLowerCase() === 'cookie') cookie = value;
                requestHeaders[key] = [String(value)];
            }
            const body = {
                url: link,
                filename,
                referer: headers.Referer || `${location.origin}/`,
                requestHeaders,
                responseHeaders: {},
                tabUrl: location.href,
                tabId: ''
            };
            if (filesize) body.fileSize = filesize;
            if (cookie) body.cookie = cookie;
            const post = (timeout) => new Promise((resolve) => {
                GM_xmlhttpRequest({
                    method: 'POST',
                    url: 'http://127.0.0.1:8597/download',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-XDM-Extension': 'chrome/3.6'
                    },
                    data: JSON.stringify(body),
                    timeout,
                    onload: (r) => resolve({ kind: 'response', status: r.status, text: r.responseText || r.response || '' }),
                    ontimeout: () => resolve({ kind: 'timeout' }),
                    onerror: () => resolve({ kind: 'down' })
                });
            });
            let raw = await post(15000);
            if (raw.kind === 'down') {
                // 探测结果可能已过期，以实际连接失败为准再行唤起
                this.launchXDM();
                if (!(await this.waitXDMReady(15000))) {
                    this._xdmDown = true;
                    return { ok: false, kind: 'down', why: 'XDM 未响应' };
                }
                raw = await post(15000);
            }
            if (raw.kind === 'down') {
                this._xdmDown = true;
                return { ok: false, kind: 'down', why: 'XDM 未响应' };
            }
            if (raw.kind === 'timeout') return { ok: false, kind: 'timeout', why: 'XDM 响应超时' };
            if (raw.status >= 200 && raw.status < 300) {
                this._xdmDown = false;
                return { ok: true };
            }
            return {
                ok: false,
                kind: 'http',
                status: raw.status,
                why: 'HTTP ' + raw.status + (raw.text ? '：' + String(raw.text).slice(0, 160) : '')
            };
        },

        listenElement(element, callback) {
            if (!element) return;
            if (watched[element]) return;
            watched[element] = true;
            const checkInterval = 500, warnAfter = 15000;
            let warned = false;
            const startAt = Date.now();
            function checkElement() {
                if (document.querySelector(element)) {
                    let ok = true;
                    try { callback(); } catch (e) {
                        ok = false;   // 回调抛错说明没挂上，下一轮再试
                        console.warn('[FerryLink] 挂载回调出错，稍后重试：', e && e.message);
                    }
                    if (ok) return;
                }
                setTimeout(checkElement, checkInterval);
                if (!warned && !document.querySelector('.fl-button') && Date.now() - startAt > warnAfter) {
                    warned = true;
                    console.warn('[FerryLink] 挂载点未出现：' + element + '（15 秒内一直没找到，页面结构可能已改）');
                }
            }
            checkElement();
        },
        // 挂载点会被框架重绘，监听 DOM 变化较轮询更省
        watchDom(callback) {
            if (typeof MutationObserver !== 'function' || !document.body) return;
            let last = 0;
            new MutationObserver(() => {
                if ($('.fl-button').length) return;
                let now = Date.now();
                if (now - last < 50) return;   // 连试失败时节流，别把主线程拖住
                last = now;
                // 待框架本轮渲染完成后再插入，延迟一帧优于被覆盖后闪烁
                requestAnimationFrame(() => { if (!$('.fl-button').length) callback(); });
            }).observe(document.body, { childList: true, subtree: true });
        },
        // 重渲染会清除按钮：立即挂载、短暂重试、监听 DOM
        mountWithRetry(mount, guard) {
            let tries = 0, running = false;
            const done = () => {
                try {
                    if (guard && !guard()) {   // 页型不对就撤掉，不留能点的孤儿
                        $('.fl-button').remove();
                        return true;
                    }
                    if ($('.fl-button').length) return true;
                    return mount() === true;
                } catch (e) {
                    console.warn('[FerryLink] 挂载回调出错，稍后重试：', e && e.message);
                    return false;
                }
            };
            // 单飞：密集重绘时不叠加多条重试链
            const retry = () => {
                if (running) return;
                running = true;
                const step = () => {
                    if (done() || ++tries > 10) { running = false; return; }
                    setTimeout(step, 300);
                };
                step();
            };
            this._flRetry = () => { tries = 0; retry(); };
            retry();
            if (!this._flWatching) {
                this._flWatching = true;
                this.watchDom(() => { if (!running) this._flRetry && this._flRetry(); });
                // hash 路由未触发整块重绘时无 DOM 事件，须依赖这两个监听重新判定页型
                const onRoute = () => setTimeout(() => this._flRetry && this._flRetry(), 150);
                window.addEventListener('hashchange', onRoute);
                window.addEventListener('popstate', onRoute);
            }
        },
        addFerryLinkStyle() {
            color = base.settingChoice('setting_theme_color');
            const darkRules = `
            .ferrylink-swal-popup, .fl-popup { background: #1d1e1f !important; color: #d8d9da; }
            .swal2-popup { background: #1d1e1f !important; }
            .swal2-title { color: #e8eaed; }
            .swal2-html-container { color: #d8d9da; }
            .swal2-close { color: #8b8e93; }
            .swal2-close:hover { color: #d8d9da; }
            .swal2-confirm { background-color: ${color} !important; }
            .swal2-cancel { background-color: #3a3b3d !important; color: #d8d9da !important; }
            .fl-setting-row { border-bottom-color: #343536; }
            .fl-setting-row-name { color: #e8eaed; }
            .fl-setting-row-sub, .fl-setting-tip-text, .fl-setting-help { color: #8b8e93; }
            .fl-remote-setting { border-color: #3d5364; background: #202d36; }
            .fl-remote-label { color: #e8eaed; }
            .fl-remote-switch { background: #5b6068; }
            .fl-setting-row-click:hover { background: #2a2b2c; }
            .fl-setting-row-click::after { color: #8b8e93; }
            .fl-setting-row-click:hover::after { color: ${color}; }
            .fl-label { color: #e8eaed; }
            .fl-idm-bubble { box-shadow: 0 0 0 3px #1d1e1f, 0 8px 24px rgba(0, 0, 0, .45); }
            .fl-input { background: #2a2b2c; border-color: #3f4041; color: #e8eaed; }
            .fl-input::placeholder { color: #6b6e73; }
            .fl-color-box { border-color: #3f4041; }
            .fl-color-box.checked { border-color: #e8eaed !important; }
            .fl-dl-panel { color: #d8d9da; }
            .fl-dl-intro, .fl-dl-help, .fl-dl-file-count, .fl-dl-section-label, .fl-dl-proto-group-label { color: #8b8e93; }
            .fl-dl-files { border-top-color: #343536; border-bottom-color: #343536; }
            .fl-dl-section { border-top-color: #343536; }
            .fl-dl-file-row:hover { background: #2a2b2c; }
            .fl-dl-file-name { color: #e8eaed; }
            .fl-dl-file-size { color: #8b8e93; }
            .fl-dl-file-link { color: #a8abb0; }
            .fl-mark.ok { color: #9ccc65; }
            .fl-mark.no { color: #e06c75; }
            .fl-dl-gray .fl-dl-file-link { color: #e06c75; }
            /* 深色模式下提亮滚动条，否则与深色背景同色难以辨识 */
            body.fl-dark ::-webkit-scrollbar-thumb { background-color: rgba(255,255,255,.22); }
            body.fl-dark ::-webkit-scrollbar-thumb:hover { background-color: rgba(255,255,255,.3); }
            .fl-dl-chip { background: #2a2b2c; border-color: #3f4041; color: #c9cacc; }
            .fl-dl-chip.active { background: ${color}; border-color: ${color}; color: #fff; }
            .fl-dl-default-btn { background: #2a2b2c; border-color: #3f4041; color: #c9cacc; }
            .fl-dl-default-btn:focus-visible { box-shadow: 0 0 0 2px #1d1e1f, 0 0 0 4px currentColor; }
            .fl-dl-default-btn:hover { background: #343536; border-color: ${color}; color: ${color}; }
            .fl-dl-default-btn.is-set { background: #1b2c35; border-color: #26617f; color: ${color}; }
            .fl-dl-default-btn.is-set .fl-dl-default-tag, .fl-dl-default-btn.is-set .fl-dl-default-name { color: #d8d9da; }
            .fl-dl-default-btn.is-set .fl-dl-default-x { color: #8b8e93; }
            .fl-dl-default-btn.is-set:hover { background: #3f2226; border-color: #5a2f33; }
            .fl-dl-default-btn.is-set:hover .fl-dl-default-tag, .fl-dl-default-btn.is-set:hover .fl-dl-default-name, .fl-dl-default-btn.is-set:hover .fl-dl-default-x { color: #e06c75; }
            .fl-dl-actions { border-top-color: #343536; }
            .fl-dl-btn-secondary { background: #2a2b2c; color: #c9cacc; border-color: #3f4041; }
            .fl-dl-btn-secondary:hover { background: #343536; }
            .fl-dl-btn-primary:disabled { background: #2a2b2c; color: #5b5e63; }
            .fl-dl-toast { background: #2a2b2c; color: #e8eaed; border-color: #3f4041; }
            .fl-dl-toast-success { border-color: #67c23a; color: #95d475; }
            .fl-dl-toast-error { border-color: #f56c6c; color: #f89898; }
            .fl-dl-empty { color: #8b8e93; }
            .fl-dl-empty svg { color: #5e6165; }
            .fl-dl-intro { background: #2a2b2c; border: 1px solid #343536; color: #a8abb0; }
            .fl-dl-intro b { color: #e8eaed; }
            .fl-rpc-port-heading { color: #8b8e93; }
            .fl-rpc-port-list > div { border-bottom-color: #3f4041; }
            .fl-rpc-port-list > div > span { color: #a8abb0; }
            .fl-rpc-port-list b { color: #e8eaed; }
            .fl-dl-error { color: #e06c75; }
            .fl-cut-row { border-bottom-color: rgb(255 255 255 / 8%); }
            .fl-cut-size { color: #8b8e93; }
            .fl-cut-list { background: #2b2c2e; border-color: rgb(255 255 255 / 7%); }
            .fl-cut-list::-webkit-scrollbar-thumb { background: rgb(255 255 255 / 18%); }
            .fl-cut-list::-webkit-scrollbar-thumb:hover { background: rgb(255 255 255 / 32%); }

            .fl-dl-retry { background: #2a2b2c; border-color: ${color}; color: ${color}; }
            .fl-dl-retry:hover { background: ${color}22; }
            .swal2-popup, .swal2-title, .swal2-html-container { color: #e8eaed; }
            `;
            // 组合选择器每项均须带前缀，否则仅首项生效
            const darkScoped = darkRules.trim().split('\n').map(l => l.trim() ? l.trim().replace(/(^|,\s+)([.#])/g, '$1body.fl-dark $2') : l).join('\n');
            let css = `
            body::-webkit-scrollbar { display: none }
            ::-webkit-scrollbar { width: 6px; height: 10px }
            ::-webkit-scrollbar-track { border-radius: 0; background: none }
            ::-webkit-scrollbar-thumb { background-color: rgba(85,85,85,.65) }
            ::-webkit-scrollbar-thumb,::-webkit-scrollbar-thumb:hover { border-radius: 999px; -webkit-box-shadow: inset 0 0 6px rgba(0,0,0,.2) }
            ::-webkit-scrollbar-thumb:hover { background-color: rgba(85,85,85,.75) }
            /* 面板外弹窗使用 16px 基准，面板本体 12px */
            .swal2-popup { font-size: 16px !important; }
            .fl-popup { font-size: 12.5px !important; border-radius: 6px !important; box-shadow: 0 1px 2px rgb(28 28 32 / 4%), 0 6px 16px rgb(28 28 32 / 8%) !important; }
            .fl-cut-popup .swal2-html-container { text-align: left; }
            .fl-cut-list { margin: 0; padding: 6px 13px; border-radius: 12px; border: 1px solid rgb(0 0 0 / 5%); background: #f5f6f7; max-height: 214px; overflow-y: auto; overscroll-behavior: contain; }
            .fl-cut-list::-webkit-scrollbar { width: 9px; }
            .fl-cut-list::-webkit-scrollbar-button { display: none; height: 0; }
            .fl-cut-list::-webkit-scrollbar-track { background: transparent; }
            .fl-cut-list::-webkit-scrollbar-thumb { border-radius: 99px; background: rgb(0 0 0 / 18%); }
            .fl-cut-list::-webkit-scrollbar-thumb:hover { background: rgb(0 0 0 / 30%); }
            .fl-cut-row { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; padding: 7px 0; border-bottom: 1px solid rgb(0 0 0 / 6%); }
            .fl-cut-name { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
            .fl-cut-size { flex: 0 0 auto; color: #6b7078; font-variant-numeric: tabular-nums; }
            .fl-cut-row:last-child { border-bottom: 0; }
            .fl-cut-popup { padding-bottom: 20px !important; }
            .fl-cut-popup .swal2-header { align-items: center; padding: 0; }
            .fl-cut-popup .swal2-title { font-size: 17px; font-weight: 600; letter-spacing: -0.01em; text-align: center; margin: 0 0 6px; }
            .fl-cut-popup .swal2-actions { margin-top: 20px; }
            .fl-cut-popup .swal2-actions .swal2-confirm {
                min-width: 150px; min-height: 38px; padding: 8px 22px;
                border: 0; border-radius: 8px;
                background: ${color}; color: #fff;
                font-size: 14.5px; font-weight: 500; letter-spacing: 0;
                box-shadow: none;
                transition: opacity 180ms, background-color 180ms;
            }
            .fl-cut-popup .swal2-actions .swal2-confirm:hover { opacity: 0.9; }
            .fl-cut-popup .swal2-actions .swal2-confirm:active { opacity: 0.82; }
            .fl-cut-popup .swal2-actions .swal2-confirm:focus { box-shadow: none; outline: 2px solid ${color}; outline-offset: 2px; }
            .fl-cut-popup .swal2-actions .swal2-confirm:focus:not(:focus-visible) { outline: none; }
            .fl-popup a { color: ${color} !important; }
            .tag-danger { color: #cc3235; margin: 0 5px; }
            .ali-button { display: inline-flex; align-items: center; justify-content: center; border: 0 solid transparent; border-radius: 5px; white-space: nowrap; flex-shrink: 0; font-size: 14px; line-height: 1.5; outline: 0; touch-action: manipulation; transition: background .3s ease; color: #fff; background: #637dff; margin-left: 20px; padding: 0 12px; position: relative; cursor: pointer; height: 32px; min-height: 32px; }
            .ali-button:hover { background: #7a90ff; }
            .ali-button:focus-visible { outline: 2px solid #637dff; outline-offset: 2px; }
            .xunlei-button { display: inline-flex; align-items: center; justify-content: center; border: 0 solid transparent; border-radius: 4px; white-space: nowrap; flex-shrink: 0; font-size: 14px; line-height: 1.5; outline: 0; touch-action: manipulation; transition: background .3s ease; color: #fff; background: #3f85ff; margin-left: 12px; padding: 0 12px; position: relative; cursor: pointer; height: 36px; min-height: 32px; }
            .xunlei-button i { line-height: 36px; padding-left: 2px; }
            .xunlei-button:hover { background: #619bff; }
            .xunlei-button:focus-visible { outline: 2px solid #3f85ff; outline-offset: 2px; }
            /* 分享页按钮：几何与字体与站点按钮一致，仅处理状态色 */
            .fl-share-btn { background: var(--fl-share-bg, #3f85ff); color: #fff; cursor: pointer; flex-shrink: 0; transition: background-color .2s ease, color .2s ease; }
            .fl-share-btn:hover { background: #619bff; }
            .fl-share-btn:active { background: #2f75f0; }
            .fl-share-btn:focus-visible { outline: 2px solid #3f85ff; outline-offset: 2px; }
            /* 未选中时仅淡化图标，底色与文字不变 */
            .fl-share-btn i { color: inherit; }
            .fl-share-btn .text { color: #fff; }
            .fl-share-btn.is-disabled { color: rgba(255, 255, 255, 0.4); cursor: not-allowed; background: var(--fl-share-bg, #3f85ff); }
            .fl-share-btn.is-disabled:hover, .fl-share-btn.is-disabled:active { background: var(--fl-share-bg, #3f85ff); }
            .tianyi-button { display: inline-flex; align-items: center; justify-content: center; margin-right: 12px; padding: 0 12px; border-radius: 2px; color: #fff; font-size: 12px; border: 1px solid #0073e3; background: #2b89ea; cursor: pointer; position: relative; min-height: 30px; line-height: 28px; transition: background .3s ease; width: auto; white-space: nowrap; text-align: center; }
            .tianyi-button:hover { border-color: #1874d3; background: #3699ff; }
            .tianyi-button:focus-visible { outline: 2px solid #2b89ea; outline-offset: 2px; }
            .yidong-button { float: left; position: relative; display: flex; align-items: center; justify-content: center; gap: 4px; margin: 20px 24px 20px 0; width: 98px; height: 36px; background: #3181f9; border-radius: 2px; font-size: 14px; color: #fff; line-height: 1; text-align: center; cursor: pointer; min-height: 32px; transition: background .3s ease; }
            .yidong-button svg { width: 20px; height: 20px; flex: 0 0 auto; }
            .yidong-button:hover { background: #2d76e5; }
            .yidong-button:focus-visible { outline: 2px solid #3181f9; outline-offset: 2px; }
            .quark-button { display: inline-flex; align-items: center; justify-content: center; border: 0; border-radius: 8px; white-space: nowrap; flex-shrink: 0; font-size: 12px; font-weight: 600; line-height: 1.5; outline: 0; color: #fff; background: #0d53ff; margin-right: 16px; padding: 0 10px; position: relative; cursor: pointer; height: 36px; min-height: 32px; transition: background .3s ease; }
            .quark-button svg { width: 20px; height: 20px; margin-right: 0; flex: 0 0 auto; }
            .quark-button:hover { background: #3a72ff; border-color: #3a72ff; }
            .quark-button:focus-visible { outline: 2px solid #3f85ff; outline-offset: 2px; }
            .ctfile-button { display: inline-flex; align-items: center; justify-content: center; gap: 8px; box-sizing: border-box; margin: 6px; height: 48px; padding: 0 24px; border: 1px solid #1677ff; border-radius: 8px; background: #1677ff; color: #fff; font-family: inherit; font-size: 16px; font-weight: 700; line-height: 1; white-space: nowrap; flex-shrink: 0; cursor: pointer; transition: background-color .15s, border-color .15s, box-shadow .15s; }
            .ctfile-button:hover { background: #0958d9; border-color: #0958d9; }
            .ctfile-button:active { background: #003eb3; border-color: #003eb3; }
            .ctfile-button:focus-visible { outline: 2px solid #0958d9; outline-offset: 2px; }
            .ctfile-button svg { width: 18px; height: 18px; flex-shrink: 0; }
            .guangya-button { display: inline-flex; align-items: center; justify-content: center; gap: 4px; height: 36px; padding: 0 15px; margin: 0; border: 1px solid transparent; border-radius: 8px; background: #ff6800; color: #fff; font-family: inherit; font-size: 14px; font-weight: 400; line-height: 1; white-space: nowrap; cursor: pointer; transition: background .2s ease, border-color .2s ease; }
            .guangya-button:hover { background: #f06200; border-color: #f06200; }
            .guangya-button:focus-visible { outline: 2px solid #ff6800; outline-offset: 2px; }
            .fl-button.fl-button-share { display: inline-flex; align-items: center; justify-content: center; gap: 6px; box-sizing: border-box; height: 36px; padding: 0 16px; margin: 0 8px 0 0; border: 1px solid var(--fl-bd, #09aaff); border-radius: 18px; background: var(--fl-bg, #f0faff); color: var(--fl-fg, #09aaff); font-family: inherit; font-size: 14px; font-weight: 700; line-height: 1; text-decoration: none; white-space: nowrap; flex-shrink: 0; cursor: pointer; }
            .fl-button.fl-button-share:hover { background: var(--fl-bg-h, #e1f4ff); }
            .fl-button.fl-button-share:focus-visible { outline: 2px solid var(--fl-bd, #09aaff); outline-offset: 2px; }
            .fl-button.fl-button-share svg { width: 16px; height: 16px; flex-shrink: 0; }
            .ctfile-button-sm { height: 30px; padding: 0 14px; gap: 6px; font-size: 14px; font-weight: 600; }
            .ctfile-button-sm svg { width: 16px; height: 16px; }
            /* 与「上传/上传文件夹」样式一致：色值、高度、圆角在挂载时从相邻按钮读取（--fl-*） */
            .ctfile-button-peer { margin: 0; height: var(--fl-h, 32px); padding: 0 16px; gap: 8px; border: 1px solid var(--fl-bd, #1677ff); border-radius: var(--fl-r, 8px); background: var(--fl-bg, #1677ff); color: var(--fl-fg, #fff); font-size: var(--fl-fs, 14px); font-weight: var(--fl-fw, 600); }
            .ctfile-button-peer:hover { box-shadow: inset 0 0 0 999px rgba(255, 255, 255, .14); }
            .ctfile-button-peer:active { box-shadow: inset 0 0 0 999px rgba(0, 0, 0, .12); }
            .ctfile-button-peer:focus-visible { outline: 2px solid var(--fl-bd, #1677ff); outline-offset: 2px; }
            .ctfile-button-peer svg { width: 18px; height: 18px; }
            .pointer { cursor: pointer; }
            /* 设置页：菜单式主设置页行样式 */
            .fl-setting-list { text-align: left; }
            .fl-setting-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 8px; margin: 0 -8px; border-bottom: 1px solid #e6e8eb; }
            .fl-setting-row:last-child { border-bottom: 0; }
            .fl-setting-row-main { flex: 1; min-width: 0; }
            .fl-setting-row-name { font-size: 14px; color: #303133; }
            .fl-setting-row-sub { font-size: 11px; color: #6b7078; margin-top: 2px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
            .fl-setting-row-click { cursor: pointer; border-radius: 6px; }
            .fl-setting-row-click::after { content: '›'; font-size: 20px; line-height: 1; color: #6b7078; transition: color 150ms; }
            .fl-setting-row-click:hover { background: #f5f6f7; }
            .fl-setting-row-click:hover .fl-setting-row-name { color: ${color}; }
            .fl-setting-row-click:hover::after { color: ${color}; }
            .fl-setting-tip-text { font-size: 11px; color: #6b7078; line-height: 1.7; margin-top: 10px; text-align: left; }
            .fl-idm-field { position: relative; flex: 1; display: flex; }
            .fl-idm-bubble { position: absolute; left: 0; top: calc(100% + 8px); z-index: 20; display: inline-flex; align-items: center; gap: 7px; width: max-content; max-width: 260px; padding: 9px 13px; border-radius: 10px; background: #514226; color: #f4f6fa; font-size: 12.5px; line-height: 1.45; letter-spacing: .01em; text-align: left; box-shadow: 0 0 0 3px #fff, 0 8px 24px rgba(60, 40, 10, .22); opacity: 0; transform: translateY(-3px); pointer-events: none; transition: opacity .2s cubic-bezier(.16, 1, .3, 1), transform .2s cubic-bezier(.16, 1, .3, 1); }
            .fl-idm-bubble-icon { flex: 0 0 auto; display: block; }
            .fl-idm-bubble::before { content: ''; position: absolute; left: 14px; top: -6px; border: 6px solid transparent; border-top: 0; border-bottom-color: #514226; }
            .fl-idm-bubble.fl-shown { opacity: 1; transform: translateY(0); }
            @keyframes fl-idm-shake {
                0%, 100% { transform: translate3d(0, 0, 0); }
                15% { transform: translate3d(-3px, 0, 0); }
                30% { transform: translate3d(3px, 0, 0); }
                45% { transform: translate3d(-2px, 0, 0); }
                60% { transform: translate3d(2px, 0, 0); }
                75% { transform: translate3d(-1px, 0, 0); }
            }
            .fl-idm-bubble.is-shake { animation: fl-idm-shake .34s cubic-bezier(.36, .07, .19, .97) 1; }
            .fl-setting-help { font-size: 12px; color: #6b7078; margin-top: 8px; text-align: center; }
            /* 同 .fl-dl-help a：设置页该行为文字与链接混排，同样需隔离宿主样式 */
            .fl-setting-help a { color: ${color}; text-decoration: none; font: inherit; vertical-align: baseline; }
            .fl-setting-help a:hover { text-decoration: underline; }
            .fl-setting-label { display: flex; align-items: center; justify-content: space-between; padding-top: 10px; }
            .fl-remote-setting { position: relative; display: inline-flex; align-items: center; gap: 10px; margin-top: 14px; padding: 8px 11px 8px 9px; border: 1px solid #d8eafb; border-radius: 8px; background: #f6faff; cursor: help; transition: border-color 150ms ease, box-shadow 150ms ease, background-color 150ms ease; }
            .fl-remote-setting input { position: absolute; width: 1px; height: 1px; opacity: 0; }
            .fl-remote-switch { position: relative; width: 40px; height: 22px; border-radius: 999px; background: #b8bec8; box-shadow: inset 0 0 0 1px rgba(0, 0, 0, .08); transition: background-color 150ms ease, box-shadow 150ms ease; }
            .fl-remote-switch::after { content: ''; position: absolute; top: 3px; left: 3px; width: 16px; height: 16px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0, 0, 0, .22); transition: transform 150ms ease; }
            .fl-remote-setting input:checked + .fl-remote-switch { background: ${color}; }
            .fl-remote-setting input:checked + .fl-remote-switch { box-shadow: 0 0 0 3px ${color}26; }
            .fl-remote-setting input:checked + .fl-remote-switch::after { transform: translateX(18px); }
            .fl-remote-setting input:focus-visible + .fl-remote-switch { outline: 2px solid ${color}; outline-offset: 3px; }
            .fl-remote-label { font-size: 14px; font-weight: 600; color: #303133; cursor: pointer; }
            .fl-label { flex: 0 0 100px; text-align: left; }
            .fl-input { flex: 1; padding: 8px 10px; border: 1px solid #e6e8eb; border-radius: 6px; font-size: 14px; background: #fff; color: #303133; transition: border-color 180ms ease; }
            .fl-input:focus { outline: none; border-color: ${color}; }
            .fl-setting-select { flex: 0 0 180px; min-height: 36px; cursor: pointer; appearance: none; -webkit-appearance: none; padding-right: 30px; background-image: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23909399' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 10px center; }
            .fl-setting-select:focus-visible { outline: 2px solid ${color}; outline-offset: 2px; }
            .fl-color { flex: 1; display: flex; flex-wrap: wrap; gap: 8px; }
            .fl-color-box { width: 30px; height: 30px; box-sizing: border-box; border: 1px solid #e6e8eb; border-radius: 6px; cursor: pointer; transition: border-color 150ms; }
            .fl-color-box:hover { border-color: ${color}; }
            .fl-color-box.checked { border: 3px dashed #303133 !important }
            .fl-color-box:focus-visible { outline: 2px solid ${color}; outline-offset: 2px; }
            .swal2-close { color: #8b8e93; }
            /* swal2 关闭按钮焦点轮廓：Tab 导航或弹窗打开时的自动聚焦均会触发 */
            .swal2-close:focus, .swal2-close:focus-visible { outline: 0 !important; box-shadow: none !important; }
            .swal2-container { z-index: 200000 !important; }
            .ferrylink-swal-container { z-index: 2147483647 !important; }
            .ferrylink-swal-popup { z-index: 2147483647 !important; }
            body.swal2-height-auto { height: inherit !important; }
                        .btn-operate .btn-main { display:flex; align-items:center; }
            /* ---- L3 UI 层：下载面板样式 fl-dl-* ---- */
            .fl-dl-panel { width: 100%; font-size: 13.5px; }
            .fl-dl-intro { font-size: 13px; color: #606266; line-height: 1.65; margin-bottom: 12px; padding: 10px 14px; border-radius: 8px; background: #f5f6f7; }
            .fl-dl-intro b { color: #303133; font-weight: 600; }
            .fl-dl-intro a { color: ${color}; }
            .fl-rpc-intro { text-align: left; }
            .fl-rpc-ports { margin-top: 14px; }
            .fl-rpc-port-heading { margin-bottom: 3px; color: #8a9099; font-size: 11px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; }
            .fl-rpc-port-list { max-width: 340px; }
            .fl-rpc-port-list > div { display: flex; align-items: baseline; justify-content: space-between; gap: 24px; padding: 7px 0; border-bottom: 1px solid #e5e8ec; }
            .fl-rpc-port-list > div:last-child { border-bottom: 0; }
            .fl-rpc-port-list > div > span { color: #626a75; }
            .fl-rpc-port-list b { color: #252a31; font-size: 14px; font-variant-numeric: tabular-nums; }
            .fl-dl-help { font-size: 12.5px; color: #6b7078; margin-top: 10px; }
            /* 宿主页会重置裸链接的字号与字体，导致「帮助：」偏高，此处用 font: inherit 对齐 */
            .fl-dl-help a { color: ${color}; text-decoration: none; font: inherit; vertical-align: baseline; }
            .fl-dl-help a:hover { text-decoration: underline; }
            .fl-dl-btn:focus-visible, .fl-dl-chip:focus-visible { outline: 2px solid ${color}; outline-offset: 2px; }
            .fl-dl-files { max-height: 320px; overflow-y: auto; margin: 0 -10px; padding: 0 10px; border-top: 1px solid #e6e8eb; }
            .fl-dl-file-count { font-size: 12.5px; color: #6b7078; margin-bottom: 6px; font-weight: 600; }
            /* 左右各外扩 10px 后由 padding 抵消，使 hover 底色与列表上下通栏边线同宽对齐 */
            .fl-dl-file-row { display: flex; align-items: center; gap: 10px; margin: 0 -10px; padding: 8px 20px; transition: background 180ms; }
            .fl-dl-file-row:hover { background: #f2f4f7; }
            .fl-dl-file-name { flex: 0 0 200px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-weight: 500; color: #111; }
            .fl-dl-file-size { flex: 0 0 70px; font-size: 12.5px; color: #6b7078; text-align: right; }
            .fl-dl-file-link { flex: 1; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 12.5px; color: #787774; }
            .fl-dl-file-status { flex: 0 0 auto; font-size: 13px; min-width: 22px; text-align: center; }
            .fl-mark { font-size: 16px; font-weight: 700; line-height: 1; }
            .fl-mark.ok { color: #518c17; }
            .fl-mark.no { color: #cc3235; }
            /* 灰行仅弱化名称、大小与状态，原因单元格保持清晰，因其为用户主要阅读内容 */
            .fl-dl-gray .fl-dl-file-name, .fl-dl-gray .fl-dl-file-size, .fl-dl-gray .fl-dl-file-status { opacity: 0.45; }
            .fl-dl-gray .fl-dl-file-link { color: #cc3235; }
            .fl-dl-section { margin: 0 -10px; padding: 14px 10px; border-top: 1px solid #e6e8eb; }
            .fl-dl-section-label { font-size: 12.5px; color: #6b7078; margin-bottom: 8px; font-weight: 600; }
            .fl-dl-default-btn { display: inline-flex; align-items: center; gap: 5px; margin-left: 8px; height: 22px; padding: 0 9px; border: 1px solid #d4d8de; border-radius: 999px; background: #fff; color: #606266; font-size: 12px; font-weight: 400; line-height: 1; font-family: inherit; cursor: pointer; vertical-align: middle; transition: background-color 180ms, border-color 180ms, color 180ms; }
            .fl-dl-default-btn svg { flex: 0 0 auto; }
            .fl-dl-default-btn:hover { border-color: #b9dff2; background: #f4fbff; color: #0a7bb8; }
            .fl-dl-default-btn:focus-visible { outline: none; box-shadow: 0 0 0 2px #fff, 0 0 0 4px currentColor; }
            .fl-dl-default-btn.is-set { border-color: #bfe9ff; background: #eef9ff; color: #0a7bb8; }
            .fl-dl-default-btn.is-set .fl-dl-default-tag { color: #303133; font-weight: 600; }
            .fl-dl-default-btn.is-set .fl-dl-default-name { max-width: 168px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #303133; }
            .fl-dl-default-btn.is-set .fl-dl-default-x { color: #8b8e93; }
            .fl-dl-default-btn.is-set:hover { border-color: #f2b7b9; background: #fef0f0; color: #cc3235; }
            .fl-dl-default-btn.is-set:hover .fl-dl-default-tag, .fl-dl-default-btn.is-set:hover .fl-dl-default-name { color: #cc3235; }
            .fl-dl-default-btn.is-set:hover .fl-dl-default-x { color: #cc3235; }
            #fl-dl-protocol-chips { row-gap: 4px; }
            .fl-dl-chips { display: flex; flex-wrap: wrap; gap: 8px; }
            .fl-dl-chip { display: inline-flex; align-items: center; padding: 8px 18px; border-radius: 999px; font-size: 13.5px; border: 1px solid #d4d8de; background: #fafbfc; color: #606266; cursor: pointer; transition: background-color 180ms, border-color 180ms, color 180ms; white-space: nowrap; }
            .fl-dl-chip:hover { border-color: ${color}; color: ${color}; }
            .fl-dl-chip.active { background: ${color}; border-color: ${color}; color: #fff; }
            .fl-dl-chip.disabled { opacity: 0.4; cursor: not-allowed; pointer-events: none; }
            .fl-dl-proto-group { width: 100%; }
            .fl-dl-proto-group-label { font-size: 12px; color: #6b7078; margin: 4px 0; }
            .fl-dl-actions { display: flex; align-items: center; gap: 10px; padding-top: 14px; border-top: 1px solid #e6e8eb; }
            .fl-dl-btn { padding: 8px 22px; border-radius: 8px; font-size: 13.5px; border: 0; cursor: pointer; transition: background-color 180ms, border-color 180ms, color 180ms; white-space: nowrap; min-height: 38px; }
            .fl-dl-btn-primary { background: ${color}; color: #fff; font-size: 14.5px; font-weight: 500; min-width: 150px; }
            .fl-dl-btn-primary:hover { opacity: 0.9; }
            .fl-dl-btn-primary:disabled { background: #f5f6f7; color: #c0c4cc; cursor: not-allowed; font-weight: 400; }
            .fl-dl-btn-secondary { background: #fff; color: #606266; border: 1px solid #d4d8de; }
            .fl-dl-btn-right { margin-left: auto; }
            .fl-dl-btn-secondary:hover { background: #f5f6f7; }
            .fl-dl-btn-secondary:disabled { opacity: 0.5; cursor: not-allowed; }
            .fl-dl-error { padding: 16px; text-align: center; color: #cc3235; }
            .fl-dl-toast { position: fixed; top: 10vh; left: 50%; transform: translateX(-50%); z-index: 2147483647; display: flex; align-items: center; background: #fff; color: #303133; border: 1px solid #e6e8eb; padding: 12px 24px; border-radius: 8px; font-size: 15px; font-weight: 500; box-shadow: 0 4px 16px rgb(28 28 32 / 18%), 0 1px 3px rgb(28 28 32 / 12%); max-width: 80vw; }
            .fl-dl-toast span { word-break: break-all; }
            .fl-dl-toast-success { border-color: #67c23a; color: #2f7a17; }
            .fl-dl-toast-error { border-color: #f56c6c; color: #c03639; }
            .fl-dl-empty { padding: 14px 28px; text-align: center; color: #6b7078; font-size: 14.5px; }
            .fl-dl-empty svg { display: block; margin: 0 auto 10px; color: #c3c8cf; }
            .fl-dl-empty-title { font-size: 15.5px; }
            .fl-dl-retry { margin-top: 10px; padding: 8px 22px; min-height: 38px; border-radius: 8px; border: 1px solid ${color}; color: ${color}; background: #fff; cursor: pointer; font-size: 13px; }
            .fl-dl-retry:hover { background: ${color}11; }
            /* 弹窗入场：drop（平滑掉落） */
            @keyframes ferrylinkDrop {
                0%   { transform: translateY(-30px); opacity: 0; }
                100% { transform: translateY(0);    opacity: 1; }
            }
            .swal2-popup:not(.swal2-hide) { animation: ferrylinkDrop 0.42s cubic-bezier(.22,.61,.36,1) both; }
            .fl-popup-flip:not(.swal2-hide) { animation: ferrylinkFlip 0.45s cubic-bezier(.22,.61,.36,1) both; transform-origin: center; }
            /* 系统启用减少动态效果时不播放入场动画 */
            @media (prefers-reduced-motion: reduce) {
                .swal2-popup:not(.swal2-hide), .fl-popup-flip:not(.swal2-hide) { animation: none; }
            }
            ::selection { background: ${color}33; color: inherit; }
            @keyframes ferrylinkFlip {
                0%   { transform: perspective(800px) rotateY(-80deg); opacity: 0; }
                100% { transform: perspective(800px) rotateY(0); opacity: 1; }
            }
            ${darkScoped}
            .fl-setting-actions { display: flex; align-items: center; justify-content: center; gap: 80px; padding-top: 14px; }
            .fl-setting-theme-btn { flex: 0 0 auto; min-height: 32px; padding: 4px 16px; cursor: pointer; }
            `;
            this.addStyle('ferrylink-style', 'style', css);
            this.applyThemeMode();
        },
        applyThemeMode() {
            const dark = base.settingChoice('setting_theme_mode') === 'dark';
            $(document.body).toggleClass('fl-dark', dark);
        },
    };
    const LOCAL_CONFIG = {
        baidu: {
            pcs: {"0": "https://pan.baidu.com/rest/2.0/xpan/multimedia?method=filemetas&dlink=1", "1": "https://pan.baidu.com/api/sharedownload?channel=chunlei&web=1&app_id=250528", "2": "https://pan.baidu.com/share/tplconfig?fields=sign,timestamp&channel=chunlei&web=1&app_id=250528&clienttype=0", "3": "https://openapi.baidu.com/oauth/2.0/authorize?client_id=IlLqBbU3GjQ0t46TRwFateTprHWl39zF&response_type=token&redirect_uri=oob&confirm_login=0&scope=basic,netdisk", "4": "https://openapi.baidu.com/oauth/2.0/login_success"},
            btn: {"home": ".tcuLAu", "main": ".wp-s-agile-tool-bar__header"},
            ua: "pan.baidu.com",
            api: {0: "API 下载", 1: ''},
            aria: {0: "Aria 下载", 1: ''},
            rpc: {0: "RPC 下载", 1: ''},
            curl: {0: "cURL 下载", 1: ''},
            bc: {0: "BC 下载", 1: ''},
        },
        ali: {
            pcs: {"0": "https://api.aliyundrive.com/v2/file/get_share_link_download_url", "1": "https://api.aliyundrive.com/v2/file/get_download_url"},
            btn: {"home": "[class*=\"header--\"] > [class*=\"actions--\"], [class*=\"header--\"] [class*=\"actions--\"]"},
            dom: {"list": "[class*=\"node-list-table-view--\"]", "grid": "[class*=\"node-list-grid-view--\"]", "switch": "[class*=\"switch-wrapper--\"]"},
            api: {0: "API 下载", 1: ''},
            aria: {0: "Aria 下载", 1: ''},
            rpc: {0: "RPC 下载", 1: ''},
            curl: {0: "cURL 下载", 1: ''},
            bc: {0: "BC 下载", 1: ''},
        },
        tianyi: {
            pcs: {"0": "https://cloud.189.cn/api/open/file/getFileDownloadUrl.action", "1": "https://api.cloud.189.cn/open/oauth2/ssoH5.action", "2": "https://api.cloud.189.cn/open/file/getFileDownloadUrl.action"},
            btn: {"home": "[class*=\"FileHead_file-head-left\"]"},
            api: {0: "API 下载", 1: ''},
            aria: {0: "Aria 下载", 1: ''},
            rpc: {0: "RPC 下载", 1: ''},
            curl: {0: "cURL 下载", 1: ''},
            bc: {0: "BC 下载", 1: ''},
        },
        xunlei: {
            pcs: {"0": "https://api-pan.xunlei.com/drive/v1/files/"},
            share: "https://api-pan.xunlei.com/drive/v1/share/file_info",
            btn: {"home": ".FileMenu__menus--HFKwO"},
            api: {0: "API 下载", 1: ''},
            aria: {0: "Aria 下载", 1: ''},
            rpc: {0: "RPC 下载", 1: ''},
            curl: {0: "cURL 下载", 1: ''},
            bc: {0: "BC 下载", 1: ''},
        },
        quark: {
            pcs: {"0": "https://drive-pc.quark.cn/1/clouddrive/file/download?pr=ucpro&fr=pc&sys=win32&ve=6.9.7.761", "1": "https://drive-social-api.quark.cn/1/clouddrive/chat/conv/file/acquire_dl_token?pr=ucpro&fr=pc&sys=win32&ve=6.9.7.761&fr=win&la=zh-CN&ch=pckk%40product_guanwan"},
            btn: {"home": ".btn-operate .btn-main"},
            ua: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 QuarkPC/6.9.7.761 QuarkCloudDrivePC/6.9.7.761 quark-cloud-drive/2.5.40",
            api: {0: "API 下载", 1: ''},
            aria: {0: "Aria 下载", 1: ''},
            rpc: {0: "RPC 下载", 1: ''},
            curl: {0: "cURL 下载", 1: ''},
            bc: {0: "BC 下载", 1: ''},
        },
        yidong: {
            pcs: {"0": "https://personal-kd-njs.yun.139.com/hcy/file/getDownloadUrl", "1": "https://caiyun.139.com/stapi/outlink/content/download"},
            btn: {"home": ".top_button"},
            api: {0: "API 下载", 1: ''},
            aria: {0: "Aria 下载", 1: ''},
            rpc: {0: "RPC 下载", 1: ''},
            curl: {0: "cURL 下载", 1: ''},
            bc: {0: "BC 下载", 1: ''},
        },
        guangya: {
            pcs: {
                "0": "https://api.guangyapan.com/userres/v1/get_res_download_url",
                "1": "https://api.guangyapan.com/userres/v1/file/rename",
                "2": "https://api.guangyapan.com/userres/v1/file/get_file_detail",
                "3": "https://api.guangyapan.com/userres/v1/file/get_vod_download_url",
            },
            btn: {"home": ""},
            api: {0: "API 下载", 1: ''},
            aria: {0: "Aria 下载", 1: ''},
            rpc: {0: "RPC 下载", 1: ''},
            curl: {0: "cURL 下载", 1: ''},
            bc: {0: "BC 下载", 1: ''},
        },
    };

    // L1 适配层：各网盘适配器，禁止互相引用
    let baidu = {
        site: 'baidu',
        _linkCache: [],   // dlink 内存缓存 [{ id: fs_id, expires, data }]，会话级、不落 GM 存储
        _getFidArray() {
            let fidlist = [];
            selectedFiles.forEach(v => {
                if (+v.isdir === 1) return;
                let fid = v.fs_id !== undefined && v.fs_id !== null ? v.fs_id
                    : (v.file_id !== undefined && v.file_id !== null ? v.file_id : v.id);
                if (fid !== undefined && fid !== null && fid !== '') fidlist.push(fid);
            });
            return fidlist;
        },

        setBDUSS(done) {
            const save = (BDUSS) => {
                if (BDUSS) base.setStorage("baiduyunPlugin_BDUSS", {BDUSS});
                done && done(!!BDUSS);
            };
            try {
                if (GM_cookie) {
                    GM_cookie('list', {name: 'BDUSS'}, (cookies, error) => {
                        if (!error && cookies && cookies[0] && cookies[0].value) {
                            save(cookies[0].value);
                        } else {
                            save(base.getCookie('BDUSS'));
                        }
                    });
                    return;
                }
            } catch (e) {
            }
            save(base.getCookie('BDUSS'));
        },
        getBDUSS() {
            let baiduyunPlugin_BDUSS = base.getStorage('baiduyunPlugin_BDUSS') ? base.getStorage('baiduyunPlugin_BDUSS') : '{"baiduyunPlugin_BDUSS":""}';
            return baiduyunPlugin_BDUSS.BDUSS || '';
        },
        convertLinkToAria(link, filename, ua) {
            let BDUSS = this.getBDUSS();
            filename = base.fixFilename(filename);
            let cookie = BDUSS ? ` --header "Cookie: BDUSS=${BDUSS}"` : '';
            return encodeURIComponent(`aria2c "${link}" --out "${filename}" -x 16 -s 16 -k 1M --header "User-Agent: ${ua}"${cookie}`);
        },
        convertLinkToBC(link, filename, ua) {
            let BDUSS = this.getBDUSS();
            let cookie = BDUSS ? `BDUSS=${BDUSS}` : '';
            let bc = `AA/${encodeURIComponent(filename)}/?url=${encodeURIComponent(link)}&cookie=${encodeURIComponent(cookie)}&user_agent=${encodeURIComponent(ua)}ZZ`;
            return encodeURIComponent(`bc://http/${base.e(bc)}`);
        },
        convertLinkToCurl(link, filename, ua) {
            let BDUSS = this.getBDUSS();
            let terminal = base.settingChoice('setting_terminal_type');
            filename = base.fixFilename(filename);
            let cookie = BDUSS ? ` -b "BDUSS=${BDUSS}"` : '';
            return encodeURIComponent(`${terminal !== 'wp' ? 'curl' : 'curl.exe'} -L -C - "${link}" -o "${filename}" -A "${ua}"${cookie}`);
        },
        addPageListener() {
            doc.on('click', '.fl-button', async (e) => {
                if ($(e.target).closest('.g-button-menu, .menu').length) return;
                base.loading();
                if (pageNum === 'share') this.setBDUSS();
                try { await this.getPCSLink(); } catch (err) { Swal.close(); base.renderErrorPanel('获取下载链接失败：' + (err && err.message || '未知错误'), this); } finally { if (document.querySelector('.swal2-popup.swal2-loading')) Swal.close(); }
            });
        },
        addButton() {
            const $button = $(`<div class="fl-button" style="position: relative; display: inline-block; margin-right: 8px;"><div style="color:#fff;background: ${color};border-color:${color}" class="g-button g-button-blue"><span class="g-button-right"><em class="icon icon-download"></em><span class="text" style="width: 60px;">下载助手</span></span></div>`);
            const $mainButton = $(`<div class="fl-button" style="position: relative; display: inline-block; margin-right: 16px;"><button class="u-button u-button--primary u-button--small is-round is-has-icon" style="background: ${color};border-color: ${color};font-size: 14px; height: 32px; padding: 8px 16px; border: none; border-radius: 16px;"><i class="u-icon u-icon-download"></i><span>下载助手</span></button>`);
            const $shareButton = $(`<a class="fl-button fl-button-share" href="javascript:;" title="下载助手">${BTN_ICON}<span>下载助手</span></a>`);
            if (color) [['--fl-fg', color], ['--fl-bd', color], ['--fl-bg', color + '1f'], ['--fl-bg-h', color + '3d']].forEach((kv) => $shareButton[0].style.setProperty(kv[0], kv[1]));
            base.mountWithRetry(() => {
                pageNum = this.detectPage();
                if (pageNum === 'share' && this._shareIsMine()) return true;
                let sel = pageNum === 'share' ? this._shareMountSel() : (panInfo.btn[pageNum] || panInfo.btn.main);
                let $toolWrap = pageNum === 'share' ? $(sel).first() : $(sel);
                if (!$toolWrap.length) return false;
                let $btn = pageNum === 'main' ? $mainButton : (pageNum === 'share' ? $shareButton : $button);
                if (pageNum === 'share' && !/x-button-box/.test(sel)) $toolWrap.append($btn);
                else $toolWrap.prepend($btn);
                return true;
            }, () => !!this.detectPage());
            // 分享页在点击后再读取，避免仅打开页面即写入存储
            if (pageNum !== 'share') this.setBDUSS();
            this.addPageListener();
        },
        async getToken() {
            const saveToken = (token) => {
                if (token) {
                    base.setValue('baidu_access_token', token);
                    base.setValue('baidu_access_token_bduss', this.getBDUSS());
                    this.getCurrentUK().then((uk) => {
                        if (uk) base.setValue('baidu_access_token_uk', uk);
                    });
                }
                return token;
            };
            const waitForToken = (maxAttempts = 30) => new Promise((resolve) => {
                let attempts = 0;
                const interval = setInterval(() => {
                    const token = base.getValue('baidu_access_token');
                    if (token) {
                        clearInterval(interval);
                        resolve(token);
                    }
                    attempts++;
                    if (attempts > maxAttempts) {
                        clearInterval(interval);
                        resolve('');
                    }
                }, 1000);
            });
            let stage = '';
            try {
                if (base.getFinalUrl) {
                    stage = '取授权页';
                    let res = await base.getFinalUrl(panInfo.pcs[3]);
                    if (res.includes('authorize')) {
                        stage = '取授权页 HTML';
                        let html = await base.get(panInfo.pcs[3], {}, 'text');
                        let bdstoken = html.match(/name="bdstoken"\s+value="([^"]+)"/)?.[1];
                        let client_id = html.match(/name="client_id"\s+value="([^"]+)"/)?.[1];
                        if (bdstoken && client_id) {
                            stage = '提交授权';
                            let data = {
                                grant_permissions_arr: 'netdisk',
                                bdstoken: bdstoken,
                                client_id: client_id,
                                response_type: 'token',
                                display: 'page',
                                grant_permissions: 'basic,netdisk'
                            };
                            await base.post(panInfo.pcs[3], base.stringify(data), {'Content-Type': 'application/x-www-form-urlencoded'});
                            let res2 = await base.getFinalUrl(panInfo.pcs[3]);
                            let t = saveToken(res2.match(/access_token=([^&]+)/)?.[1]);
                            if (t) return t;
                            console.warn('[FerryLink] 百度授权后未返回 access_token');
                        } else {
                            console.warn('[FerryLink] 百度授权页缺少 bdstoken/client_id');
                        }
                    } else {
                        let t = saveToken(res.match(/access_token=([^&]+)/)?.[1]);
                        if (t) return t;
                        console.warn('[FerryLink] 百度回跳地址缺少 access_token');
                    }
                }
            } catch (e) {
                console.warn('[FerryLink] 百度静默授权失败（' + stage + '）：' + (e && e.message || e));
            }
            base.deleteValue('baidu_access_token');
            base.tipLoading('已打开百度授权页，正在等待授权完成…');
            GM_openInTab(panInfo.pcs[3], {active: false, insert: true, setParent: true});
            let token = await waitForToken();
            // 授权页可能在超时后才写入，随后再读取一次
            if (!token) token = base.getValue('baidu_access_token');
            return saveToken(token);
        },
        async getCurrentUK() {
            try {
                let res = await Promise.race([
                    base.get('https://pan.baidu.com/rest/2.0/xpan/nas?method=uinfo', {"User-Agent": panInfo.ua}),
                    new Promise((resolve) => setTimeout(() => resolve(null), 3000))
                ]);
                if (res && res.errno === 0 && res.user_info && res.user_info.uk) {
                    return String(res.user_info.uk);
                }
            } catch (e) {}
            return '';
        },
        async preflightAccount() {
            try {
                let accessToken = base.getValue('baidu_access_token');
                let storedUK = base.getValue('baidu_access_token_uk');
                if (!accessToken || !storedUK) return;
                let currentUK = await this.getCurrentUK();
                if (!currentUK) return;
                if (currentUK !== storedUK) {
                    base.deleteValue('baidu_access_token');
                    base.deleteValue('baidu_access_token_bduss');
                    base.deleteValue('baidu_access_token_uk');
                }
            } catch (e) {
                    message.error('百度授权失败：' + (e.message || '未知错误'));
                }
        },
        async getPCSLink(maxRequestTime = 1) {
            if (pageNum === 'share') return this._shareLink();
            selectedFiles = this.getSelectedList();
            let fidArray = this._getFidArray(), res;
            const authFail = () => { Swal.close(); return base.renderErrorPanel('百度授权未完成：请刷新重试，仍失败请确认已登录百度', this); };
            if (pageNum === 'home' || pageNum === 'main') {
                if (selectedFiles.length === 0) {
                    Swal.close(); return base.renderDownloadPanel([], this);
                }
                if (!fidArray.length) {
                    Swal.close(); return message.error('提示：请打开文件夹后勾选文件！');
                }
                let currentBDUSS = this.getBDUSS();
                let storedBDUSS = base.getValue('baidu_access_token_bduss');
                let accessToken = base.getValue('baidu_access_token');
                if (accessToken) {
                    let currentUK = await this.getCurrentUK();
                    let storedUK = base.getValue('baidu_access_token_uk');
                    let mismatch = false;
                    if (currentUK && storedUK && storedUK !== currentUK) mismatch = true;
                    if (!mismatch && currentBDUSS && storedBDUSS && storedBDUSS !== currentBDUSS) mismatch = true;
                    if (mismatch) {
                        base.deleteValue('baidu_access_token');
                        base.deleteValue('baidu_access_token_bduss');
                        base.deleteValue('baidu_access_token_uk');
                        this._linkCache = [];   // 账号变了，旧 dlink 绑定的是别人的 uk，全废
                        accessToken = '';
                    } else if (currentUK && !storedUK) {
                        base.setValue('baidu_access_token_uk', currentUK);
                    } else if (currentBDUSS && !storedBDUSS) {
                        base.setValue('baidu_access_token_bduss', currentBDUSS);
                    }
                }
                if (!accessToken) accessToken = await this.getToken();
                if (!accessToken) return authFail();

                const now = Date.now();
                const files = selectedFiles.filter(v => +v.isdir !== 1);
                const pending = files.filter(it => {
                    const idx = this._linkCache.findIndex(c => c.id == it.fs_id);
                    if (idx === -1) return true;
                    if (this._linkCache[idx].expires > now) {
                        Object.assign(it, this._linkCache[idx].data);
                        return false;
                    }
                    this._linkCache.splice(idx, 1);
                    return true;
                });

                // 百度 fsids 上限 100，取 50 预留余量
                const BATCH = 50;
                let returnedCount = 0, refreshed = false, anyMarked = false;
                for (let i = 0; i < pending.length; i += BATCH) {
                    const batch = pending.slice(i, i + BATCH);
                    const fsids = encodeURIComponent('[' + batch.map(x => x.fs_id) + ']');
                    const url = `${panInfo.pcs[0]}&fsids=${fsids}&access_token=${accessToken}`;
                    try {
                        res = await base.get(url, {"User-Agent": panInfo.ua});
                    } catch (e) { res = null; }

                    if (res && res.errno === 112) {
                        Swal.close(); return message.error('提示：页面过期，请刷新重试！');
                    }
                    if (!res || res.errno !== 0) {
                        if (!refreshed && maxRequestTime >= 1) {
                            refreshed = true;
                            base.deleteValue('baidu_access_token');
                            base.deleteValue('baidu_access_token_bduss');
                            base.deleteValue('baidu_access_token_uk');
                            accessToken = await this.getToken();
                            if (!accessToken) return authFail();
                            i -= BATCH; continue;
                        }
                        const reason = res && res.errno
                            ? `获取下载地址失败（错误码 ${res.errno}）`
                            : '请求失败，请重试';
                        batch.forEach(x => { x.dlink = reason; });
                        anyMarked = true;
                    } else if (!Array.isArray(res.list)) {
                        // 百度会将错误说明放入 list（如大文件需 SVIP），不重试
                        const text = typeof res.list === 'string' && res.list ? res.list : '该文件未返回下载链接';
                        batch.forEach(x => { x.dlink = text; });
                        anyMarked = true;
                    } else {
                        batch.forEach(x => {
                            const hit = res.list.find(li => li.fs_id == x.fs_id);
                            if (hit) {
                                Object.assign(x, hit);
                                returnedCount++;
                                this._linkCache.push({ id: x.fs_id, expires: now + 4 * 60 * 60 * 1000, data: hit });
                            } else if (res.list.length > 0) {
                                x.dlink = '该文件未返回下载链接（可能已失效或被禁止下载）';
                                anyMarked = true;
                            }
                        });
                    }

                    const hc = Swal.getHtmlContainer && Swal.getHtmlContainer();
                    if (hc) hc.textContent = `已获取 ${Math.min(i + BATCH, pending.length)} / ${pending.length} 个地址`;
                    if (i + BATCH < pending.length) await base.sleep(1000);
                }

                if (pending.length > 0 && returnedCount === 0 && !anyMarked) {
                    if (maxRequestTime >= 1) {
                        base.deleteValue('baidu_access_token');
                        base.deleteValue('baidu_access_token_bduss');
                        base.deleteValue('baidu_access_token_uk');
                        if (!(await this.getToken())) return authFail();
                        return this.getPCSLink(maxRequestTime - 1);
                    }
                    return message.error('提示：获取下载链接失败！请刷新网页后重试！');
                }
                const normalized = this.normalizeList(files);
                base.renderDownloadPanel(normalized, this);
            }
        },
        _shareInfo() {
            let scope = (typeof unsafeWindow !== 'undefined' && unsafeWindow) ? unsafeWindow : window;
            let dump = null;
            try { dump = scope.locals && scope.locals.dump ? scope.locals.dump() : null; } catch (e) { }
            let has = dump && typeof dump === 'object';
            let pick = (k) => {
                let v = has ? dump[k] : null;
                v = v && typeof v === 'object' && 'value' in v ? v.value : v;
                return v === undefined || v === null ? '' : String(v);
            };
            let raw = has && dump.file_list ? (dump.file_list.value || dump.file_list) : null;
            let list = Array.isArray(raw) ? raw : [];
            let sekey = String(scope.currentSekey || '');
            let m = /^\/s\/([^/?#]+)/.exec(location.pathname);
            return { pick: pick, list: list, sekey: sekey, surl: m ? m[1] : '', hasDump: !!has };
        },
        // 需携带页面来源，使用页面 fetch 发送
        _shareRequest(url, method, body) {
            let scope = (typeof unsafeWindow !== 'undefined' && unsafeWindow) ? unsafeWindow : window;
            let toJson = (t) => {
                if (t && typeof t === 'object') return t;
                try { return JSON.parse(t); } catch (e) {
                    throw new Error('接口返回的不是数据（可能未登录或页面已改版）');
                }
            };
            if (typeof scope.fetch === 'function') {
                let opt = { method: method, credentials: 'include' };
                if (method !== 'GET') {
                    opt.headers = { 'Content-Type': 'application/x-www-form-urlencoded' };
                    opt.body = body;
                }
                // 阻塞会长期占用单飞位，到时自动中断
                let ctrl = new AbortController();
                opt.signal = ctrl.signal;
                let timer = setTimeout(() => ctrl.abort(), 20000);
                return scope.fetch(url, opt).then(r => r.text()).then(t => { clearTimeout(timer); return toJson(t); }).catch((e) => {
                    clearTimeout(timer);
                    // POST 可能已被接收，重发将导致重复提交
                    if (method !== 'GET') throw new Error(e && e.name === 'AbortError' ? '请求超时，请稍后重试' : ((e && e.message) || '请求超时或失败，请稍后重试'));
                    return Promise.resolve(base.get(url)).then(toJson);
                });
            }
            return method === 'GET'
                ? Promise.resolve(base.get(url)).then(toJson)
                : Promise.resolve(base.post(url, body, { 'Content-Type': 'application/x-www-form-urlencoded', 'Referer': location.origin }, 'text')).then(toJson);
        },
        _shareMountSel() {
            let cands = ['.module-share-bottom-bar .x-button-box', '.module-share-top-bar .x-button-box', '.share-header-bar'];
            for (let i = 0; i < cands.length; i++) {
                if (document.querySelector(cands[i])) return cands[i];
            }
            return '';
        },
        // 自建的分享存在「取消分享」，不挂载按钮
        _shareIsMine() {
            let bars = document.querySelectorAll('.share-header-bar, .module-share-top-bar, .module-share-bottom-bar');
            return Array.from(bars).some(b => Array.from(b.querySelectorAll('button, a')).some(el => /^取消分享$/.test((el.textContent || '').trim())));
        },
        // data-file-key 即 fs_id
        _shareChecked() {
            let rows = document.querySelectorAll('.JS-list-view-item[data-file-key]');
            if (!rows.length) return null;
            let picked = [];
            rows.forEach(r => {
                if (!r.classList.contains('JS-item-active') && !r.querySelector('.wp-checkbox--checked')) return;
                let id = r.getAttribute('data-file-key') || '';
                if (id) picked.push({ fs_id: id });
            });
            return picked;
        },
        // 无法读取时返回 null，以区别于「确实未勾选」
        _shareSelected() {
            let scope = (typeof unsafeWindow !== 'undefined' && unsafeWindow) ? unsafeWindow : window;
            let ctx = null;
            try { ctx = require('system-core:context/context.js'); } catch (e) { }
            if (!ctx) { try { ctx = scope.require('system-core:context/context.js'); } catch (e) { } }
            let got = null;
            try { got = ctx && ctx.instanceForSystem.list.getSelected(); } catch (e) { }
            if (Array.isArray(got) && got.length) return got;
            let dom = this._shareChecked();
            return dom === null ? (Array.isArray(got) ? got : null) : dom;
        },
        async _shareLink() {
            if (this._shareChain) return this._shareChain;
            this._shareChain = this._shareFetch();
            try { return await this._shareChain; } finally { this._shareChain = null; }
        },
        async _shareFetch() {
            let ref = this._shareInfo();
            const fail = (msg) => { Swal.close(); base.renderErrorPanel(msg, this); };
            if (!ref.surl) return fail('读不到分享标识，请刷新页面后重试');
            if (!ref.hasDump) return fail('读不到页面信息（locals 未就绪），请刷新页面后重试');
            // 仅在明确未登录时拦截，字段缺失交由接口报错
            if (ref.pick('loginstate') === '0') return fail('分享页下载需要登录百度网盘，请登录后重试');
            if (!ref.pick('shareid') || !ref.pick('share_uk')) return fail('页面里的分享标识不完整，请刷新页面后重试');
            let read = this._shareSelected();
            let meta = {};
            ref.list.forEach(v => { if (v && v.fs_id !== undefined && v.fs_id !== null) meta[String(v.fs_id)] = v; });
            let picked = (read || []).map(v => Object.assign({}, v, meta[String(v.fs_id)] || {}));
            // 误判仅增加提示，不会多下载文件
            let hasPicker = !!(document.querySelector('.JS-list-view-item .wp-checkbox, .JS-list-view-item input[type=checkbox]'));
            // 单文件页无勾选框，直接采用清单中的唯一项
            if (!picked.length && ref.list.length === 1 && !hasPicker) picked = ref.list;
            // 多文件且无勾选框：不猜测，明确提示
            if (!picked.length && !hasPicker && ref.list.length > 1) return fail('页面上没有勾选框，请刷新页面或换用支持的分享版式');
            if (!picked.length && read === null) return fail('读不到页面的勾选状态，请刷新页面后重试');
            if (!picked.length) { Swal.close(); base.renderDownloadPanel([], this); return; }
            // 类型仅来自页面清单，无法获取时不作猜测
            if (picked.some(v => v && (v.isdir == null || v.isdir === ''))) return fail('读不到文件类型，请刷新页面后重试');
            let files = picked.filter(v => v && +v.isdir !== 1);
            if (!files.length) { Swal.close(); message.error('提示：分享页只支持文件，请勾选文件后再试！'); return; }
            if (files.length > 20) return fail('一次最多取 20 个文件（当前 ' + files.length + ' 个），请减少勾选后重试');
            let bdstoken = ref.pick('bdstoken');
            let tplUrl = panInfo.pcs[2] + '&surl=' + encodeURIComponent(ref.surl) + (bdstoken ? '&bdstoken=' + encodeURIComponent(bdstoken) : '');
            let tpl = await this._shareRequest(tplUrl, 'GET');
            let sign = (tpl && tpl.data) || {};
            if (!sign.sign || !sign.timestamp) {
                let why = tpl && tpl.errno ? '（errno ' + tpl.errno + (tpl.errmsg ? '：' + tpl.errmsg : '') + '）' : '';
                return fail('取不到分享签名' + why + '，请刷新页面后重试');
            }
            let dlUrl = panInfo.pcs[1] + '&sign=' + encodeURIComponent(sign.sign) + '&timestamp=' + encodeURIComponent(sign.timestamp);
            let uk = encodeURIComponent(ref.pick('share_uk'));
            let primaryid = encodeURIComponent(ref.pick('shareid'));
            let rows = [];
            for (let i = 0; i < files.length; i++) {
                let it = files[i];
                if (files.length > 1) base.tipLoading('正在获取下载链接 ' + (i + 1) + '/' + files.length + '…');
                let fid = it.fs_id || it.file_id || it.id || '';
                let row = { server_filename: it.server_filename || it.filename || '', size: it.size, isdir: it.isdir };
                if (!fid) {
                    row.dlink = '读不到文件标识，请刷新页面后重试';
                    rows.push(row);
                    continue;
                }
                try {
                    let form = 'encrypt=0&product=share'
                        + (ref.sekey ? '&extra=' + encodeURIComponent(JSON.stringify({ sekey: ref.sekey })) : '')
                        + '&timestamp=' + encodeURIComponent(sign.timestamp)
                        + '&uk=' + uk
                        + '&primaryid=' + primaryid
                        + '&fid_list=' + encodeURIComponent(JSON.stringify([String(fid)]));
                    let res = await this._shareRequest(dlUrl, 'POST', form);
                    if (res && res.errno === 0 && Array.isArray(res.list) && res.list.length) {
                        row = Object.assign(row, res.list[0]);
                    } else if (res && res.errno === 0 && typeof res.list === 'string') {
                        row.dlink = '该文件超过百度可获取限制，需保存到网盘后下载';
                    } else if (res && res.errno === 0) {
                        row.dlink = '接口没有返回下载地址，请稍后重试';
                    } else if (res && res.errno === -20) {
                        row.dlink = '百度要求人机验证，请先在该页面点一次「下载」输完验证码，再回来重试';
                    } else if (res && (res.errno === 9019 || /needverify/.test(String(res.errmsg)))) {
                        row.dlink = '百度要求身份验证，请刷新页面后重试';
                    } else {
                        row.dlink = '获取下载地址失败：' + String((res && (res.errmsg || res.show_msg || res.errno)) || '').slice(0, 60);
                    }
                } catch (e) {
                    row.dlink = '获取下载地址失败：' + ((e && e.message) || '未知错误');
                }
                rows.push(row);
                if (i + 1 < files.length) await base.sleep(1000);
            }
            base.renderDownloadPanel(this.normalizeList(rows, true), this);
        },
        normalizeList(list, noAuth) {
            // 分享直链无需授权，勿附加个人令牌
            let token = noAuth ? '' : base.getValue('baidu_access_token');
            return list.map(v => {
                let dlink = '';
                if (v.dlink) {
                    dlink = /^https?:\/\//.test(v.dlink) && token
                        ? v.dlink + '&access_token=' + token
                        : v.dlink;
                }
                return {
                    filename: v.server_filename || v.filename || '',
                    sizeStr: base.sizeFormat(v.size),
                    rawSize: v.size || 0,
                    dlink: dlink,
                    ext: base.getExtension(v.server_filename || v.filename),
                    isFolder: +v.isdir === 1,
                    raw: v,
                };
            });
        },
        async sendLinkToRPC(filename, link) {
            let rpc = base._rpcConfig();
            if (!rpc) return 'fail';
            let BDUSS = this.getBDUSS();
            let url = rpc.url;
            let rpcData = {
                id: new Date().getTime(),
                jsonrpc: '2.0',
                method: 'aria2.addUri',
                params: [`token:${rpc.token}`, [link], {
                    dir: rpc.dir,
                    out: base.safeRpcFilename(filename),
                    header: [`User-Agent: ${panInfo.ua}`, ...(BDUSS ? [`Cookie: BDUSS=${BDUSS}`] : [])],
                }]
            };
            try {
                let res = await base.post(url, rpcData, {"User-Agent": panInfo.ua}, '');
                if (res.result) return 'success';
                const why = (res.error && res.error.message) || '';
                base.panelNotice(base.rpcAuthHint(res) || 'RPC 拒绝请求：' + (why || '未知错误（请检查 RPC 密钥与保存路径）'));
                return 'fail';
            } catch (e) {
                const authHint = base.rpcAuthHint(e?.rpcResponse);
                if (authHint) {
                    base.panelNotice(authHint);
                    return 'fail';
                }
                base.panelNotice('无法连接 RPC（' + rpc.domain + ':' + rpc.port + '）' + (e && e.message ? '：' + e.message : '') + '，请确认下载器已启动且 RPC 服务已开启');
                return 'fail';
            }
        },
        getSelectedList() {
            try {
                return require('system-core:context/context.js').instanceForSystem.list.getSelected();
            } catch (e) {
                let panInfo = document.querySelector('.wp-s-core-pan');
                return panInfo && panInfo.__vue__ ? panInfo.__vue__.selectedList : [];
            }
        },
        detectPage() {
            let path = location.pathname, hash = location.hash || '';
            if (/^\/disk\/home/.test(path)) return 'home';
            if (/^\/disk\/main/.test(path)) {
                if (/^#\/recyclebin/.test(hash)) return '';
                return 'main';
            }
            if (/^\/s\//.test(path)) return 'share';
            return '';
        },
        async initFerryLink() {
            base.initDefaultConfig();
            base.addFerryLinkStyle();
            pageNum = this.detectPage();
            panInfo = LOCAL_CONFIG.baidu;
            Object.freeze && Object.freeze(panInfo);
            this.addButton();
            base.createTip();
            base.registerMenuCommand();
            if (pageNum !== 'share') this.preflightAccount();
        },
        async initAuthorize() {
            let authPollTimer = setInterval(() => {
                if (/openapi.baidu.com\/oauth\/2.0\/authorize/.test(location.href)) {
                    let confirmButton =
                        document.querySelector('#auth-allow') ||
                        document.querySelector('#accept') ||
                        document.querySelector('input[type="submit"]') ||
                        Array.from(document.querySelectorAll('button, a, input[type="button"]')).find(el => {
                            let t = (el.textContent || el.value || '').trim();
                            return /^(授权|允许|同意|确认|Allow|Authorize)/i.test(t);
                        });
                    if (confirmButton) {
                        confirmButton.click();
                        return;
                    }
                }
                if (/openapi.baidu.com\/oauth\/2.0\/login_success/.test(location.href)) {
                    if (location.href.includes('access_token')) {
                        let token = location.href.match(/access_token=([^&#]+)/)?.[1];
                        base.setValue('baidu_access_token', token);
                        this.getCurrentUK().then((uk) => {
                            if (uk) base.setValue('baidu_access_token_uk', uk);
                        });
                        clearInterval(authPollTimer);
                        window.close();
                    }
                }
            }, 200)
        }
    };
    let ali = {
        site: 'ali',
        convertLinkToAria(link, filename, ua) {
                    filename = base.fixFilename(filename);
                    // 阿里 CDN 缺少浏览器 UA 将返回 403，命令行亦须携带该头
                    return encodeURIComponent(`aria2c "${link}" --out "${filename}" -x 16 -s 16 -k 1M --header "Referer: ${location.origin}/" --header "User-Agent: ${ua || navigator.userAgent}"`);
                },
        convertLinkToBC(link, filename, ua) {
            return base._bc(link, filename, {
                'Referer': `${location.origin}/`,
                'User-Agent': ua || navigator.userAgent,
            });
        },
        convertLinkToCurl(link, filename, ua) {
            let terminal = base.settingChoice('setting_terminal_type');
            filename = base.fixFilename(filename);
            // -e 携带 Referer：域名会迁移，硬编码 aliyundrive.com 在 alipan.com 上会返回 403
            return encodeURIComponent(`${terminal !== 'wp' ? 'curl' : 'curl.exe'} -L -C - "${link}" -o "${filename}" -e "${location.origin}/" -A "${ua || navigator.userAgent}"`);
        },
        addPageListener() {
            doc.on('click', '.fl-button', async (e) => {
                if ($(e.target).closest('.g-button-menu, .menu').length) return;
                base.loading();
                try { await this.getPCSLink(); } catch (err) { Swal.close(); base.renderErrorPanel('获取下载链接失败：' + (err && err.message || '未知错误'), this); } finally { if (document.querySelector('.swal2-popup.swal2-loading')) Swal.close(); }
            });
        },
        async getRealLink(d, f) {
                    try {
                        let tk = base.getStorage('token');
                        tk = await base.refreshAliToken(tk);
                        if (!tk || !tk.access_token) {
                            Swal.close();
                            return message.error('提示：Token过期或缺失，请刷新网页后重试！');
                        }
                        let authorization = `${tk.token_type} ${tk.access_token}`;
                        let res = await base.post(panInfo.pcs[1], {
                            drive_id: d,
                            file_id: f
                        }, {
                            authorization,
                            "content-type": "application/json;charset=utf-8",
                            "referer": "https://www.aliyundrive.com/",
                            "x-canary": "client=windows,app=adrive,version=v6.0.0"
                        });
                        if (res.code === 'AccessTokenInvalid') {
                            Swal.close();
                            return message.error('提示：Token过期，请刷新网页后重试！');
                        }
                        if (res.url) {
                            return res.url;
                        }
                        return '';
                    } catch (e) { return ''; }
                },
        addButton() {
            let $button = $(`<div class="ali-button fl-button"><svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path d="M853.333 938.667H170.667a85.333 85.333 0 0 1-85.334-85.334v-384A85.333 85.333 0 0 1 170.667 384H288a32 32 0 0 1 0 64H170.667a21.333 21.333 0 0 0-21.334 21.333v384a21.333 21.333 0 0 0 21.334 21.334h682.666a21.333 21.333 0 0 0 21.334-21.334v-384A21.333 21.333 0 0 0 853.333 448H736a32 32 0 0 1 0-64h117.333a85.333 85.333 0 0 1 85.334 85.333v384a85.333 85.333 0 0 1-85.334 85.334z" fill="#fff"/><path d="M715.03 543.552a32.81 32.81 0 0 0-46.251 0L554.005 657.813v-540.48a32 32 0 0 0-64 0v539.734L375.893 543.488a32.79 32.79 0 0 0-46.229 0 32.427 32.427 0 0 0 0 46.037l169.557 168.811a32.81 32.81 0 0 0 46.251 0l169.557-168.81a32.47 32.47 0 0 0 0-45.974z" fill="#FF9C00"/></svg><span>下载助手</span></div>`);
            const fallbacks = [
                panInfo.btn.home,
                '[class*="header--"] [class*="actions--"]',
                '[class*="file-list-header"] [class*="action"]',
                'header [class*="upload"]',
            ];
            const tryInject = () => {
                for (const sel of fallbacks) {
                    let $el = $(sel);
                    if ($el.length) {
                        $el.append($button);
                        return true;
                    }
                }
                return false;
            };
            base.mountWithRetry(() => { pageNum = this.detectPage(); return tryInject(); }, () => this.detectPage() === 'home');
            this.addPageListener();
        },
        async getPCSLink() {
                    selectedFiles = this.getSelectedList();
                    if (selectedFiles.length === 0) {
                        Swal.close(); return base.renderDownloadPanel([], this);
                    }
                    if (this.isOnlyFolder()) {
                        Swal.close(); return message.error('提示：请打开文件夹后勾选文件！');
                    }
                let tk = base.getStorage('token');
                tk = await base.refreshAliToken(tk);
                if (!tk || !tk.access_token) {
                    Swal.close(); return message.error('提示：请先登录阿里云盘后再下载！');
                }
                try {
                    let authorization = `${tk.token_type} ${tk.access_token}`;
                    const dlQueue = selectedFiles.map(item => base.post(panInfo.pcs[1], {
                        drive_id: item.driveId,
                        file_id: item.fileId,
                    }, {
                        authorization,
                        "content-type": "application/json;charset=utf-8",
                        "referer": "https://www.aliyundrive.com/",
                        "x-canary": "client=windows,app=adrive,version=v6.0.0"
                    }));
                    (await Promise.all(dlQueue)).forEach((res, i) => {
                        if (res && res.url) selectedFiles[i].downloadUrl = res.url;
                    });
                } catch (e) {
                    Swal.close();
                    const m = (e && e.message) || '';
                    if (/AccessTokenInvalid|token/i.test(m)) {
                        return message.error('提示：Token已过期，请刷新网页后重试！');
                    }
                    return message.error('提示：获取下载链接失败（' + m + '），请刷新重试！');
                }
                if (selectedFiles.length > 20) {
                    Swal.close();
                    return message.error('提示：单次最多可勾选 20 个文件！');
                }
                let noUrlSelectList = selectedFiles.filter(v => !Boolean(v.downloadUrl))
                                let queue = [];
                                noUrlSelectList.forEach((item, index) => {
                                    queue.push(this.getRealLink(item.driveId, item.fileId));
                                });
                                const res = await Promise.all(queue);
                                res.forEach((val, index) => {
                                    if (val && typeof val === 'string' && /^https?:/.test(val)) noUrlSelectList[index].downloadUrl = val;
                                });
                                let files = this.normalizeList(selectedFiles);
            base.renderDownloadPanel(files, this);
                                                        },
                                        normalizeList(list) {
            return list.map(v => ({
                filename: v.name || '',
                sizeStr: base.sizeFormat(v.size),
                rawSize: v.size || 0,
                dlink: v.downloadUrl || '',
                isFolder: v.type === 'folder',
                raw: v,
            }));
        },
        async sendLinkToRPC(filename, link) {
            let rpc = base._rpcConfig();
            if (!rpc) return 'fail';
            let url = rpc.url;
                        const UA = navigator.userAgent;
                        let rpcData = {
                            id: new Date().getTime(),
                            jsonrpc: '2.0',
                            method: 'aria2.addUri',
                            params: [`token:${rpc.token}`, [link], {
                                dir: rpc.dir,
                                out: base.safeRpcFilename(filename),
                                header: [`Referer: ${location.origin}/`, `Origin: ${location.origin}`, `User-Agent: ${UA}`]
                            }]
                        };
                        try {
                            let res = await base.post(url, rpcData, {}, '');
                if (res.result) return 'success';
                            const why = (res.error && res.error.message) || '';
                            base.panelNotice(base.rpcAuthHint(res) || 'RPC 拒绝请求：' + (why || '未知错误（请检查 RPC 密钥与保存路径）'));
                return 'fail';
            } catch (e) {
                const authHint = base.rpcAuthHint(e?.rpcResponse);
                if (authHint) {
                    base.panelNotice(authHint);
                    return 'fail';
                }
                base.panelNotice('无法连接 RPC（' + rpc.domain + ':' + rpc.port + '）' + (e && e.message ? '：' + e.message : '') + '，请确认下载器已启动且 RPC 服务已开启');
                return 'fail';
            }
        },
        getSelectedList() {
            try {
                let selectedList = [];
                let tableDom = document.querySelector(panInfo.dom.list);
                if (tableDom) {
                    let reactObj = base.findReact(tableDom, 1);
                    if (reactObj) {
                        let props = reactObj.pendingProps;
                        if (props) {
                            let fileList = props.dataSource || [];
                            let selectedKeys = (props.selectedKeys != null) ? (Array.isArray(props.selectedKeys) ? props.selectedKeys : String(props.selectedKeys).split(',')) : [];
                            fileList.forEach((val) => {
                                if (selectedKeys.includes(val.fileId)) {
                                    selectedList.push(Object.assign({}, val));
                                }
                            });
                        }
                    }
                    return selectedList;
                }

                let gridDom = document.querySelector(panInfo.dom.grid);
                if (!gridDom) return [];
                let gridReact = base.findReact(gridDom, 0);
                if (!gridReact) return [];
                let dataSource = (gridReact.pendingProps || {}).dataSource || [];
                if (!dataSource.length) return [];
                document.querySelectorAll('[class*="node-card-container"]').forEach((card) => {
                    let cb = card.querySelector('input[type=checkbox]');
                    if (!cb || !cb.checked) return;
                    let title = card.getAttribute('title') || '';
                    let hit = dataSource.find((v) => v.name === title);
                    if (hit) selectedList.push(Object.assign({}, hit));
                });
                return selectedList;
            } catch (e) {
                return [];
            }
        },

        detectPage() {
            let path = location.pathname;
            if (/^\/(drive)/.test(path) && !/recycle-bin/.test(path)) return 'home';
            return '';
        },
        isOnlyFolder() {
            for (let i = 0; i < selectedFiles.length; i++) {
                if (selectedFiles[i].type === 'file') return false;
            }
            return true;
        },
        async initFerryLink() {
            base.initDefaultConfig();
            base.addFerryLinkStyle();
            pageNum = this.detectPage();
            panInfo = LOCAL_CONFIG.ali;
            Object.freeze && Object.freeze(panInfo);
            this.addButton();
            base.createTip();
            base.registerMenuCommand();
        }
    };
    let tianyi = {
        site: 'tianyi',
        convertLinkToAria(link, filename, ua) {
            filename = base.fixFilename(filename);
            return encodeURIComponent(`aria2c "${link}" --out "${filename}" -x 16 -s 16 -k 1M`);
        },
        convertLinkToBC(link, filename, ua) {
            let bc = `AA/${encodeURIComponent(filename)}/?url=${encodeURIComponent(link)}ZZ`;
            return encodeURIComponent(`bc://http/${base.e(bc)}`);
        },
        convertLinkToCurl(link, filename, ua) {
            let terminal = base.settingChoice('setting_terminal_type');
            filename = base.fixFilename(filename);
            return encodeURIComponent(`${terminal !== 'wp' ? 'curl' : 'curl.exe'} -L -C - "${link}" -o "${filename}"`);
        },
        addPageListener() {
            doc.on('click', '.fl-button', async (e) => {
                if ($(e.target).closest('.g-button-menu, .menu').length) return;
                base.loading();
                try { await this.getPCSLink(); } catch (err) { Swal.close(); base.renderErrorPanel('获取下载链接失败：' + (err && err.message || '未知错误'), this); } finally { if (document.querySelector('.swal2-popup.swal2-loading')) Swal.close(); }
            });
        },
        _insertBeforeUpload(container, $button) {
            if (container.firstChild) {
                container.insertBefore($button[0], container.firstChild);
            } else {
                container.appendChild($button[0]);
            }
        },
        addButton() {
            let $button = $(`<div class="tianyi-button fl-button">下载助手</div>`);
            base.mountWithRetry(() => {
                pageNum = this.detectPage();
                let container = document.querySelector(panInfo.btn.home);
                if (!container) return false;
                this._insertBeforeUpload(container, $button);
                return true;
            }, () => this.detectPage() === 'home');
            this.addPageListener();
        },
        async getToken() {
            let res = await base.getFinalUrl(panInfo.pcs[1], {});
            let accessToken = res.match(/accessToken=(\w+)/)?.[1];
            accessToken && base.setStorage('accessToken', accessToken);
            return accessToken;
        },
        _clearToken() {
            base.deleteValue('accessToken');
        },
        async getFileUrlByOnce(item, index, token) {
            try {
                if (item.downloadUrl) return {
                    index,
                    downloadUrl: item.downloadUrl
                };
                let time = Date.now(),
                    fileId = item.fileId,
                    o = "AccessToken=" + token + "&Timestamp=" + time + "&fileId=" + fileId,
                    url = panInfo.pcs[2] + '?fileId=' + fileId;
                let sign = md5(o).toString();
                let res = await base.get(url, {
                    "accept": "application/json;charset=UTF-8",
                    "sign-type": 1,
                    "accesstoken": token,
                    "timestamp": time,
                    "signature": sign
                });
                if (res.res_code === 0) {
                    return {
                        index,
                        downloadUrl: res.fileDownloadUrl
                    };
                } else if (res.errorCode === 'InvalidSessionKey' || res.errorCode === 'InvalidAccessToken') {
                    return {
                        index,
                        downloadUrl: '提示：请先登录网盘！',
                        authFailed: true
                    };
                    return {
                        index,
                        downloadUrl: '提示：请先[转存]文件，前往[我的网盘]中下载！'
                    };
                } else {
                    return {
                        index,
                        downloadUrl: '获取下载地址失败，请刷新重试！'
                    };
                }
            } catch (e) {
                return {
                    index,
                    downloadUrl: '获取下载地址失败，请刷新重试！'
                };
            }
        },
        async getPCSLink() {
                    selectedFiles = this.getSelectedList();
                    if (selectedFiles.length === 0) {
                        Swal.close(); return base.renderDownloadPanel([], this);
                    }
                    if (this.isOnlyFolder()) {
                        Swal.close(); return message.error('提示：请打开文件夹后勾选文件！');
                    }
            let token = base.getStorage('accessToken') || await this.getToken();
            if (!token) {
                Swal.close(); return message.error('提示：无法获取登录凭证，请检查登录状态后重试！');
            }
            let queue = [];
            selectedFiles.forEach((item, index) => {
                queue.push(this.getFileUrlByOnce(item, index, token));
            });
            let res = await Promise.all(queue);
            const stale = res.filter(val => val.authFailed);
            if (stale.length) {
                try { this._clearToken(); } catch (e) { /* 清理失败时仍尝试取新凭证 */ }
                try { token = await this.getToken(); } catch (e) { token = null; }
                if (token) {
                    const retry = await Promise.all(stale.map(val => this.getFileUrlByOnce(selectedFiles[val.index], val.index, token)));
                    retry.forEach(val => { res[val.index] = val; });
                }
            }
            res.forEach(val => {
                selectedFiles[val.index].downloadUrl = val.downloadUrl;
            });
            let files = this.normalizeList(selectedFiles);
            base.renderDownloadPanel(files, this);
        },
        normalizeList(list) {
            return list.map(v => ({
                filename: v.fileName || '',
                sizeStr: base.sizeFormat(v.size),
                rawSize: v.size || 0,
                dlink: v.downloadUrl && /^https?:\/\//.test(v.downloadUrl) ? v.downloadUrl : '',
                isFolder: !!v.isFolder,
                raw: v,
            }));
        },
        async sendLinkToRPC(filename, link) {
            let rpc = base._rpcConfig();
            if (!rpc) return 'fail';
            let url = rpc.url;
            let rpcData = {
                id: new Date().getTime(),
                jsonrpc: '2.0',
                method: 'aria2.addUri',
                params: [`token:${rpc.token}`, [link], {
                    dir: rpc.dir,
                    out: base.safeRpcFilename(filename),
                    header: []
                }]
            };
            try {
                let res = await base.post(url, rpcData, {}, '');
                if (res.result) return 'success';
                const why = (res.error && res.error.message) || '';
                base.panelNotice(base.rpcAuthHint(res) || 'RPC 拒绝请求：' + (why || '未知错误（请检查 RPC 密钥与保存路径）'));
                return 'fail';
            } catch (e) {
                const authHint = base.rpcAuthHint(e?.rpcResponse);
                if (authHint) {
                    base.panelNotice(authHint);
                    return 'fail';
                }
                base.panelNotice('无法连接 RPC（' + rpc.domain + ':' + rpc.port + '）' + (e && e.message ? '：' + e.message : '') + '，请确认下载器已启动且 RPC 服务已开启');
                return 'fail';
            }
        },
        getSelectedList() {
            try {
                return document.querySelector(".c-file-list").__vue__.selectedList;
            } catch (e) {
                let detail = document.querySelector(".info-detail");
                return detail && detail.__vue__ ? [detail.__vue__.fileDetail] : [];
            }
        },
        detectPage() {
            let path = location.pathname;
            if (/^\/web\/main/.test(path) && !/recycle/i.test(path)) return 'home';
            return '';
        },
        isOnlyFolder() {
            for (let i = 0; i < selectedFiles.length; i++) {
                if (!selectedFiles[i].isFolder) return false;
            }
            return true;
        },
        async initFerryLink() {
            base.initDefaultConfig();
            base.addFerryLinkStyle();
            pageNum = this.detectPage();
            panInfo = LOCAL_CONFIG.tianyi;
            Object.freeze && Object.freeze(panInfo);
            this.addButton();
            this.getToken().catch(() => {});
            base.createTip();
            base.registerMenuCommand();
        }
    };
    let xunlei = {
        site: 'xunlei',
        _homeSelectors: [
            '.FileMenu__container--yB0l1',
            '.FileMenu__menus--HFKwO',
            '.file-menu',
            '.source-list-menu',
        ],
        _getAuthCookie() {
            let keys = ['userid', 'deviceid', 'XLA_CI', 'xl_fp_rt'];
            let parts = [];
            for (let k of keys) {
                let v = base.getCookie(k);
                if (v) parts.push(`${k}=${v}`);
            }
            return parts.join('; ').replace(/[\\"`$]/g, '');
        },
        convertLinkToAria(link, filename, ua) {
            filename = base.fixFilename(filename);
            let cookie = this._getAuthCookie();
            let cookieStr = cookie ? ` --header "Cookie: ${cookie}"` : '';
            let uaStr = ` --header "User-Agent: ${navigator.userAgent}"`;
            // 迅雷多 Range 会断开，aria2 仅可单线程
            // 迅雷 CDN 校验 cookie 与 UA，缺一则断连
            return encodeURIComponent(`aria2c "${link}" --out "${filename}" -x 1 -s 1${cookieStr}${uaStr}`);
        },
        convertLinkToBC(link, filename, ua) {
            return base._bc(link, filename, {
                'Cookie': this._getAuthCookie(),
                'User-Agent': ua || navigator.userAgent,
            });
        },
        convertLinkToCurl(link, filename, ua) {
            let terminal = base.settingChoice('setting_terminal_type');
            filename = base.fixFilename(filename);
            let cookie = this._getAuthCookie();
            let cookieStr = cookie ? ` -b "${cookie}"` : '';
            return encodeURIComponent(`${terminal !== 'wp' ? 'curl' : 'curl.exe'} -L -C - "${link}" -o "${filename}"${cookieStr} -H "User-Agent: ${navigator.userAgent}"`);
        },
        addPageListener() {
            if (this.__flListening) return;
            this.__flListening = true;
            doc.on('click', '.fl-button', async (e) => {
                if ($(e.target).closest('.g-button-menu, .menu').length) return;
                base.loading();
                try { await this.getPCSLink(); } catch (err) { Swal.close(); base.renderErrorPanel('获取下载链接失败：' + (err && err.message || '未知错误'), this); } finally { if (document.querySelector('.swal2-popup.swal2-loading')) Swal.close(); }
            });
        },
        _findHomeContainer() {
            if (panInfo.btn && panInfo.btn.home) {
                let el = document.querySelector(panInfo.btn.home);
                if (el) return el;
            }
            for (let sel of this._homeSelectors) {
                let el = document.querySelector(sel);
                if (el) return el;
            }
            return null;
        },
        addButton() {
            if (!pageNum) return;
            if (pageNum === 'share') {
                this._smartListen(() => {
                    let $save = $('.saveToCloud').first();
                    if (!$save.length) return;
                    let btn = document.querySelector('.fl-share-btn');
                    if (!btn) {
                        btn = this._cloneShareButton($save);
                        $save[0].before(btn);
                    }
                    if (btn.__flSave !== $save[0]) this._bindShareState($save[0], btn);
                });
                this.addPageListener();
                return;
            }
            let $button = $(`<div class="xunlei-button fl-button"><i class="xlpfont xlp-download"></i><span style="font-size: 13px; margin-left: 0; line-height: 13px;">下载助手</span></div>`);
            this._smartListen(() => {
                let container = this._findHomeContainer();
                if (container && $('.fl-button').length === 0) {
                    $(container).prepend($button);
                }
            });
            this.addPageListener();
        },
        _cloneShareButton($save) {
            let src = $save[0];
            let btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'fl-button fl-share-btn';
            this._mirrorStyle(src, btn, ['alignItems', 'justifyContent', 'gap', 'height', 'minHeight', 'padding', 'borderRadius', 'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing', 'border', 'boxShadow', 'fontFamily', 'whiteSpace', 'boxSizing', 'transition']);
            let icon = document.createElement('i');
            icon.className = 'xlpfont xlp-download';
            let text = document.createElement('span');
            text.className = 'text';
            text.textContent = '下载助手';
            btn.appendChild(icon);
            btn.appendChild(text);
            this._mirrorStyle(src.querySelector('i'), icon, ['fontSize', 'lineHeight', 'padding', 'margin']);
            this._mirrorStyle(src.querySelector('.text'), text, ['fontSize', 'lineHeight', 'fontFamily', 'fontWeight', 'letterSpacing', 'padding', 'margin']);
            let bg = getComputedStyle(src).backgroundColor;
            if (bg && bg !== 'rgba(0, 0, 0, 0)') btn.style.setProperty('--fl-share-bg', bg);
            return btn;
        },
        _bindShareState(saveEl, btn) {
            btn.__flSave = saveEl;
            let apply = () => {
                let off = !!(saveEl.disabled || saveEl.classList.contains('is-disabled'));
                btn.classList.toggle('is-disabled', off);
                btn.disabled = off;
            };
            apply();
            if (btn.__flObs) btn.__flObs.disconnect();
            btn.__flObs = new MutationObserver(apply);
            btn.__flObs.observe(saveEl, { attributes: true, attributeFilter: ['class', 'disabled'] });
        },
        _mirrorStyle(from, to, props) {
            if (!from || !to) return;
            let cs = getComputedStyle(from);
            props.forEach(p => { let v = cs[p]; if (v) to.style[p] = v; });
        },
        _smartListen(callback) {
            const checkInterval = 500;
            function check() {
                setTimeout(check, checkInterval);
                callback();
            }
            check();
        },
        getToken() {
            let credentials = {}, captcha = {};
            for (let i = 0; i < localStorage.length; i++) {
                let key = localStorage.key(i);
                if (/^credentials_/.test(key)) {
                    credentials = base.getStorage(key);
                }
                if (/^captcha_[\w]{16}/.test(key)) {
                    captcha = base.getStorage(key);
                }
            }
            let deviceid = '';
            try {
                let lsDevice = base.getStorage('deviceid');
                if (lsDevice) {
                    if (typeof lsDevice === 'string' && lsDevice.includes(',')) {
                        let match = /(\w{32})/.exec(lsDevice.split(','));
                        if (match) deviceid = match[1];
                    } else if (typeof lsDevice === 'string') {
                        let match = /(\w{32})/.exec(lsDevice);
                        if (match) deviceid = match[1];
                    }
                }
            } catch (e) {}
            if (!deviceid) {
                let cookieDevice = base.getCookie('peerid') || base.getCookie('deviceid');
                if (cookieDevice) {
                    if (cookieDevice.includes('.') && cookieDevice.length > 32) {
                        let parts = cookieDevice.split('.');
                        if (parts[1] && parts[1].length >= 32) {
                            deviceid = parts[1].substring(0, 32);
                        }
                    }
                    if (!deviceid) {
                        let match = /([0-9a-f]{32})/i.exec(cookieDevice);
                        if (match) deviceid = match[1];
                    }
                }
            }
            if (!deviceid) {
                deviceid = Array.from({length: 32}, () =>
                    Math.floor(Math.random() * 16).toString(16)
                ).join('');
            }
            let token = {
                credentials,
                captcha,
                deviceid
            };
            return token;
        },
        async getFileUrlByOnce(item, index, token) {
            try {
                if (item.downloadUrl) return {
                    index,
                    downloadUrl: item.downloadUrl,
                    mediaLink: item.mediaLink || ''
                };
                let headers = {
                    'content-type': "application/json",
                    'x-device-id': token.deviceid,
                };
                if (token.credentials && token.credentials.access_token) {
                    let tokenType = token.credentials.token_type || 'Bearer';
                    headers['Authorization'] = `${tokenType} ${token.credentials.access_token}`;
                }
                if (token.captcha && token.captcha.token) {
                    headers['x-captcha-token'] = token.captcha.token;
                }
                let res = await base.get(panInfo.pcs[0] + item.id, headers);
                if (res.web_content_link) {
                    let mediaLink = '';
                    if (Array.isArray(res.medias) && res.medias.length > 0) {
                        // 优先非原始画质，否则取首条
                        let media = res.medias.find(m => m && m.link && m.link.url && m.media_name !== '原始画质') || res.medias[0];
                        if (media && media.link && media.link.url) {
                            mediaLink = media.link.url;
                        }
                    }
                    return {
                        index,
                        downloadUrl: res.web_content_link,
                        mediaLink
                    };
                } else if (res.reason) {
                    return {
                        index,
                        downloadUrl: '获取失败：' + (res.reason || res.message || '未知错误')
                    };
                } else {
                    return {
                        index,
                        downloadUrl: '获取下载地址失败，请刷新重试！'
                    };
                }
            } catch (e) {
                return {
                    index,
                    downloadUrl: '获取下载地址失败，请刷新重试！'
                };
            }
        },
        _shareContext() {
            let match = /^\/s\/([\w-]+)/.exec(location.pathname) || [];
            let passToken = '';
            try {
                let el = document.querySelector('#__nuxt'), vm = null;
                let walk = (n) => { if (!n || vm) return; if (n.$store) { vm = n; return; } (n.$children || []).forEach(walk); };
                walk(el && el.__vue__);
                passToken = (vm && vm.$store.state.share.shareInfo.passCodeToken) || '';
            } catch (e) {}
            return { id: match[1] || '', passToken };
        },
        async getShareUrlByOnce(item, index, token, share) {
            let headers = {
                'content-type': 'application/json',
                'x-device-id': token.deviceid,
            };
            if (token.credentials && token.credentials.access_token) {
                headers['Authorization'] = `${token.credentials.token_type || 'Bearer'} ${token.credentials.access_token}`;
            }
            if (token.captcha && token.captcha.token) {
                headers['x-captcha-token'] = token.captcha.token;
            }
            // 已转存文件取原片副本
            let dst = (item.params || {}).dst_file_id;
            let own = null, ownErr = '';
            const ownResult = () => ({
                index, downloadUrl: own.link, restored: true,
                filename: own.name || item.name || '', streamSize: own.size,
            });
            if (dst) {
                try {
                    let rec = await base.get(panInfo.pcs['0'] + dst, headers);
                    let ownLink = rec && (rec.web_content_link ||
                        (rec.links && rec.links['application/octet-stream'] && rec.links['application/octet-stream'].url));
                    if (ownLink && /^https?:\/\//.test(ownLink)) {
                        own = { link: ownLink, name: rec.name || '', size: Number(rec.size || 0) };
                    }
                } catch (e) { ownErr = (e && e.message) || ''; }
            }
            let query = `share_id=${share.id}&file_id=${item.id}&pass_code_token=${encodeURIComponent(share.passToken)}`;
            let res;
            try {
                res = await base.get(`${panInfo.share}?${query}`, headers);
            } catch (e) {
                if (own) return ownResult();
                return { index, downloadUrl: '分享取链失败：' + ((e && e.message) || '网络异常，请重试') };
            }
            if (!res || res.error) {
                if (own) return ownResult();
                if (res && res.error === 'captcha_invalid') return { index, downloadUrl: '验证码已失效，请刷新页面后重试' };
                return { index, downloadUrl: '分享取链失败：' + ((res && (res.error_description || res.error)) || '未知错误') };
            }
            let info = res.file_info || {};
            let medias = (info.medias || []).filter(m => m && m.link && m.link.url);
            if (!medias.length) {
                if (own) return ownResult();
                const tail = ownErr ? '（原片取链失败：' + ownErr + '）' : '';
                if (typeof res !== 'object' || !res) return { index, downloadUrl: '分享取链失败：服务端未返回有效数据' + tail };
                return { index, downloadUrl: '分享页只提供转码视频，原文件需保存到云盘' + tail };
            }
            medias.sort((a, b) => {
                let av = a.video || {}, bv = b.video || {};
                return ((bv.height || 0) - (av.height || 0)) || ((bv.bit_rate || 0) - (av.bit_rate || 0));
            });
            let isOrigin = (m) => m.is_origin || /[?&]spr=flow(?:&|$)/.test(m.link.url || '');
            let transMedia = medias.find(m => !isOrigin(m));
            let originMedia = medias.find(isOrigin);
            let media = transMedia || medias[0];
            let filename = info.name || item.name || '';
            const fm = RE_SIZE_F.exec(media.link.url || '');
            let trans = {
                url: media.link.url, filename,
                streamSize: fm ? Number(fm[1]) : Number(media.file_size || 0),
            };
            if (own) {
                return {
                    index, downloadUrl: own.link, restored: true, mediaLink: trans.url,
                    filename: own.name || item.name || '', streamSize: own.size,
                    altLink: originMedia ? originMedia.link.url : '',
                };
            }
            // 转码完整时优先，否则取原片
            let preferred = trans;
            let alternate = null;
            if (originMedia) {
                const ofm = RE_SIZE_F.exec(originMedia.link.url || '');
                let origin = {
                    url: originMedia.link.url, filename,
                    streamSize: ofm ? Number(ofm[1]) : Number(originMedia.file_size || info.size || 0),
                };
                let transFull = trans.streamSize > 0
                    && base._readableBytes(trans.url, trans.streamSize) >= trans.streamSize;
                if (dst || !transFull) preferred = origin;
                alternate = preferred === trans ? origin : trans;
            }
            const pfm = RE_SIZE_F.exec(preferred.url || '');
            return {
                index, downloadUrl: preferred.url, mediaLink: trans.url, filename,
                size: Number(info.size || 0),
                streamSize: pfm ? Number(pfm[1]) : preferred.streamSize,
                altLink: alternate ? alternate.url : '',
            };
        },
        async getPCSLink() {
                    selectedFiles = this.getSelectedList();
                    if (selectedFiles.length === 0) {
                        Swal.close(); return base.renderDownloadPanel([], this);
                    }
                    if (this.isOnlyFolder() && pageNum !== 'share') {
                        Swal.close(); return message.error('提示：请打开文件夹后勾选文件！');
                    }
            if (pageNum === 'home') {
                let queue = [];
                let token = this.getToken();
                if (!token.credentials || !token.credentials.access_token) {
                    return message.error('提示：登录凭证获取失败，请先登录网盘后刷新页面！');
                }
                selectedFiles.forEach((item, index) => {
                    queue.push(this.getFileUrlByOnce(item, index, token));
                });
                const res = await Promise.all(queue);
                res.forEach(val => {
                    selectedFiles[val.index].downloadUrl = val.downloadUrl;
                    if (val.mediaLink) selectedFiles[val.index].mediaLink = val.mediaLink;
                });
            } else if (pageNum === 'share') {
                let token = this.getToken();
                let share = this._shareContext();
                if (!share.id) return message.error('提示：未能识别分享 ID，请刷新页面后重试');
                if (!token.credentials || !token.credentials.access_token) {
                    return message.error('提示：登录凭证获取失败，请先登录网盘后刷新页面！');
                }
                let folders = selectedFiles.filter(v => v.kind === 'drive#folder')
                    .map(v => ({
                        filename: v.name || '', rawSize: +v.size || 0,
                        sizeStr: base.sizeFormat(+v.size || 0), dlink: '',
                        errText: '文件夹请进入后选择文件', isFolder: true, raw: v,
                    }));
                let indexes = selectedFiles.map((v, i) => (v.kind === 'drive#file' ? i : -1)).filter(i => i > -1);
                let list = indexes.map(i => this.getShareUrlByOnce(selectedFiles[i], i, token, share));
                const got = await Promise.all(list);
                got.forEach(val => {
                    selectedFiles[val.index].downloadUrl = val.downloadUrl;
                    if (val.filename) selectedFiles[val.index].name = val.filename;
                    if (val.streamSize) selectedFiles[val.index].streamSize = val.streamSize;
                    if (val.size) selectedFiles[val.index].originSize = val.size;
                    if (val.restored) selectedFiles[val.index].restored = true;
                    if (val.mediaLink) selectedFiles[val.index].mediaLink = val.mediaLink;
                    if (val.altLink) selectedFiles[val.index].altLink = val.altLink;
                });
                selectedFiles = indexes.map(i => selectedFiles[i]);
                let files = this.normalizeList(selectedFiles);
                let blocked = folders.concat(files.filter(f => base._shareBlocked(f)));
                if (blocked.length) await base._showShareBlocked(blocked);
                // 文件夹保留在面板中，由用户自行移除
                files = files.concat(folders);
                base.renderDownloadPanel(files, this);
                return;
            }
            let files = this.normalizeList(selectedFiles);
            base.renderDownloadPanel(files, this);
        },
        normalizeList(list) {
            return list.map(v => {
                const size = Number(v.streamSize) || +v.size || 0;
                const usable = v.downloadUrl && /^https?:\/\//.test(v.downloadUrl);
                return {
                    filename: v.name || '',
                    sizeStr: base.sizeFormat(size),
                    rawSize: size,
                    originSize: Number(v.originSize) || 0,
                    restored: !!v.restored,
                    dlink: usable ? v.downloadUrl : '',
                    errText: usable ? '' : (v.downloadUrl || '获取下载地址失败，请刷新重试！'),
                    mediaLink: v.mediaLink && /^https?:\/\//.test(v.mediaLink) ? v.mediaLink : '',
                    altLink: v.altLink && /^https?:\/\//.test(v.altLink) ? v.altLink : '',
                    isFolder: v.kind === 'drive#folder',
                    raw: v,
                };
            });
        },
        async sendLinkToRPC(filename, link) {
            let rpc = base._rpcConfig();
            if (!rpc) return 'fail';
            let url = rpc.url;
            let authCookie = this._getAuthCookie ? this._getAuthCookie() : '';
            let rpcHeader = authCookie
                ? [`Cookie: ${authCookie}`, `User-Agent: ${navigator.userAgent}`]
                : [];
            let rpcData = {
                id: new Date().getTime(),
                jsonrpc: '2.0',
                method: 'aria2.addUri',
                params: [`token:${rpc.token}`, [link], {
                    dir: rpc.dir,
                    out: base.safeRpcFilename(filename),
                    header: rpcHeader
                }]
            };
            try {
                let res = await base.post(url, rpcData, {}, '');
                if (res.result) return 'success';
                const why = (res.error && res.error.message) || '';
                base.panelNotice(base.rpcAuthHint(res) || 'RPC 拒绝请求：' + (why || '未知错误（请检查 RPC 密钥与保存路径）'));
                return 'fail';
            } catch (e) {
                const authHint = base.rpcAuthHint(e?.rpcResponse);
                if (authHint) {
                    base.panelNotice(authHint);
                    return 'fail';
                }
                base.panelNotice('无法连接 RPC（' + rpc.domain + ':' + rpc.port + '）' + (e && e.message ? '：' + e.message : '') + '，请确认下载器已启动且 RPC 服务已开启');
                return 'fail';
            }
        },
        getSelectedList() {
            try {
                let doms = document.querySelectorAll('.SourceListItem__item--XxpOC');
                if (doms.length > 0) {
                    let selectedList = [];
                    for (let dom of doms) {
                        let domVue = dom.__vue__;
                        if (domVue && domVue.info && domVue.selected) {
                            if (domVue.selected.includes(domVue.info.id)) {
                                selectedList.push(domVue.info);
                            }
                        }
                    }
                    if (selectedList.length > 0) return selectedList;
                }
                let allItems = document.querySelectorAll('[class*="SourceListItem__item"]');
                if (allItems.length > 0) {
                    let selectedList = [];
                    for (let dom of allItems) {
                        let domVue = dom.__vue__;
                        if (domVue) {
                            let info = domVue.info || domVue.item || (domVue.$props && domVue.$props.info);
                            let selected = domVue.selected || domVue.fileSelected || (domVue.$props && domVue.$props.selected);
                            if (info && selected && selected.includes(info.id)) {
                                selectedList.push(info);
                            }
                        }
                    }
                    if (selectedList.length > 0) return selectedList;
                }
                let app = document.querySelector('#__nuxt') || document.querySelector('#app');
                if (app && app.__vue__) {
                    let rootVue = app.__vue__;
                    let found = this._findSelectedInVueTree(rootVue, 0);
                    if (found && found.length > 0) return found;
                }
                return [];
            } catch (e) {
                return [];
            }
        },
        _findSelectedInVueTree(vm, depth) {
            if (depth > 8 || !vm) return null;
            try {
                if (vm.fileSelected && vm.listInfo && Array.isArray(vm.fileSelected) && vm.fileSelected.length > 0) {
                    return vm.fileSelected.map(id => vm.listInfo[id]).filter(Boolean);
                }
                if (vm.$children) {
                    for (let child of vm.$children) {
                        let result = this._findSelectedInVueTree(child, depth + 1);
                        if (result && result.length > 0) return result;
                    }
                }
            } catch (e) {}
            return null;
        },
        detectPage() {
            let path = location.pathname;
            if (/^\/$/.test(path)) return 'home';
            if (/^\/s\//.test(path)) return 'share';
            return '';
        },
        isOnlyFolder() {
            for (let i = 0; i < selectedFiles.length; i++) {
                if (selectedFiles[i].kind === 'drive#file') return false;
            }
            return true;
        },
        async initFerryLink() {
            base.initDefaultConfig();
            base.addFerryLinkStyle();
            pageNum = this.detectPage();
            panInfo = LOCAL_CONFIG.xunlei;
            Object.freeze && Object.freeze(panInfo);
            this.addButton();
            base.createTip();
            base.registerMenuCommand();
            // 路由互切时须重新判定页型
            window.addEventListener('popstate', () => {
                const now = this.detectPage();
                if (now === pageNum) return;
                pageNum = now;
                $('.fl-button').remove();
                this.addButton();
            });
        }
    };
    let quark = {
        site: 'quark',
        convertLinkToAria(link, filename, ua) {
            filename = base.fixFilename(filename);
            return encodeURIComponent(`aria2c "${link}" --out "${filename}" --header "User-Agent: ${panInfo.ua}" --header "Cookie: ${String(document.cookie).replace(/[\\"`$]/g, '')}"`);
        },
        convertLinkToBC(link, filename, ua) {
            // 仅携带 __pus/__puus 会返回 412，须提供完整 cookie
            return base._bc(link, filename, {
                'Referer': `${location.origin}/`,
                'User-Agent': ua || navigator.userAgent,
                'Cookie': String(document.cookie),
            });
        },
        convertLinkToCurl(link, filename, ua) {
            let terminal = base.settingChoice('setting_terminal_type');
            filename = base.fixFilename(filename);
            return encodeURIComponent(`${terminal !== 'wp' ? 'curl' : 'curl.exe'} -L "${link}" -o "${filename}" -A "${panInfo.ua}" -b "${String(document.cookie).replace(/[\\"`$]/g, '')}" -r 0-`);
        },
        addPageListener() {
            if (this._listenerBound) return;
            this._listenerBound = true;
            doc.on('click', '.fl-button', async (e) => {
                if ($(e.target).closest('.g-button-menu, .menu').length) return;
                base.loading();
                try { await this.getPCSLink(); } catch (err) { Swal.close(); base.renderErrorPanel('获取下载链接失败：' + (err && err.message || '未知错误'), this); } finally { if (document.querySelector('.swal2-popup.swal2-loading')) Swal.close(); }
            });
        },
        addButton() {
            const $button = $(`<div class="quark-button fl-button"><svg width="22" height="22" viewBox="0 0 22 22" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd" stroke="#fff" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 2-2z"/><path d="M14 8h1.553c.85 0 1.16.093 1.47.267.311.174.556.43.722.756.166.326.255.65.255 1.54v4.873c0 .892-.089 1.215-.255 1.54-.166.327-.41.583-.722.757-.31.174-.62.267-1.47.267H6.447c-.85 0-1.16-.093-1.47-.267a1.778 1.778 0 01-.722-.756c-.166-.326-.255-.65-.255-1.54v-4.873c0-.892.089-1.215.255-1.54.166-.327.41-.583.722-.757.31-.174.62-.267 1.47-.267H11"/><path stroke-linecap="round" stroke-linejoin="round" d="M11 3v10"/></g></svg><span>下载助手</span></div>`);
            base.mountWithRetry(() => {
                pageNum = this.detectPage();
                let $toolWrap = $(panInfo.btn.home);
                if (!$toolWrap.length) return false;
                $toolWrap.prepend($button);
                return true;
            }, () => this.detectPage() === 'home');
        },
        // 夸克未提供 token 时会分配至限速节点，约 30KB/s
        async getAccelToken() {
            const now = Date.now();
            const cached = base.getValue('quark_accel_token');
            if (cached && cached.token && cached.expired_timestamp) {
                if (cached.expired_timestamp > now + 60000) {
                    return cached.token;
                }
            }
            const time = Math.floor(now / 1e3);
            try {
                let res = await base.post(panInfo.pcs[1], {
                    "conversation_id": "300000" + time,
                    "conversation_type": 3,
                    "msg_id": time + "000"
                }, {"content-type": "application/json;charset=utf-8", "User-Agent": panInfo.ua});
                if (res && res.code === 0 && res.data && res.data.token) {
                    base.setValue('quark_accel_token', res.data);
                    return res.data.token;
                }
            } catch (e) {}
            return '';
        },
        async getPCSLink() {
                    selectedFiles = this.getSelectedList();
                    if (selectedFiles.length === 0) {
                        Swal.close(); return base.renderDownloadPanel([], this);
                    }
                    if (this.isOnlyFolder()) {
                        Swal.close(); return message.error('提示：请打开文件夹后勾选文件！');
                    }
            let fids = [];
            selectedFiles.forEach(val => {
                fids.push(val.fid);
            });
            if (pageNum === 'home') {
                let token = await this.getAccelToken();
                let res;
                try {
                    res = await base.post(panInfo.pcs[0], {
                    "fids": fids,
                    "speedup_session": "",
                    "token": token
                    }, {"content-type": "application/json;charset=utf-8", "user-agent": panInfo.ua});
                } catch (e) {
                    if (e && e.code === 31001) {
                        Swal.close(); return message.error('提示：请先登录网盘！');
                    }
                    throw e;
                }
                if (res.code === 31001) {
                    Swal.close(); return message.error('提示：请先登录网盘！');
                }
                if (res.code !== 0) {
                                    return message.error('提示：获取链接失败！');
                                }
                                let files = this.normalizeList(res.data);
            base.renderDownloadPanel(files, this);
                            } else {
                let dialog = await Swal.fire({
                    toast: true,
                    icon: 'info',
                    title: `提示：请将文件<span class="tag-danger">[保存到网盘]</span>后前往<span class="tag-danger">[我的网盘]</span>中下载！`,
                    showConfirmButton: true,
                    confirmButtonText: '点击保存',
                    position: 'top',
                });
                if (dialog.isConfirmed) {
                    let save = document.querySelector('.file-info_r');
                    save && save.click();
                    return;
                }
            }
        },
        normalizeList(list) {
            return list.map(v => ({
                filename: v.file_name || '',
                sizeStr: base.sizeFormat(v.size),
                rawSize: v.size || 0,
                dlink: v.download_url || '',
                isFolder: v.file === false,
                raw: v,
            }));
        },
        async sendLinkToRPC(filename, link) {
            let rpc = base._rpcConfig();
            if (!rpc) return 'fail';
            let url = rpc.url;
            let rpcData = {
                id: new Date().getTime(),
                jsonrpc: '2.0',
                method: 'aria2.addUri',
                params: [`token:${rpc.token}`, [link], {
                    dir: rpc.dir,
                    out: base.safeRpcFilename(filename),
                    header: [`User-Agent: ${panInfo.ua}`, `Cookie: ${String(document.cookie)}`],
                    'user-agent': panInfo.ua,
                    'referer': `${location.origin}/`
                }]
            };
            try {
                let res = await base.post(url, rpcData, {}, '');
                if (res.result) return 'success';
                const why = (res.error && res.error.message) || '';
                base.panelNotice(base.rpcAuthHint(res) || 'RPC 拒绝请求：' + (why || '未知错误（请检查 RPC 密钥与保存路径）'));
                return 'fail';
            } catch (e) {
                const authHint = base.rpcAuthHint(e?.rpcResponse);
                if (authHint) {
                    base.panelNotice(authHint);
                    return 'fail';
                }
                base.panelNotice('无法连接 RPC（' + rpc.domain + ':' + rpc.port + '）' + (e && e.message ? '：' + e.message : '') + '，请确认下载器已启动且 RPC 服务已开启');
                return 'fail';
            }
        },
        getSelectedList() {
            try {
                let selectedList = [];
                let reactDom = document.getElementsByClassName('file-list')[0];
                let reactObj = base.findReact(reactDom);
                if (!reactObj) return [];
                let props = reactObj.props;
                if (props) {
                    let fileList = props.list || [];
                    let selectedKeys = props.selectedRowKeys || [];
                    fileList.forEach((val) => {
                        if (selectedKeys.includes(val.fid)) {
                            selectedList.push(Object.assign({}, val));
                        }
                    });
                }
                return selectedList;
            } catch (e) {
                return [];
            }
        },
        detectPage() {
            // pathname 恒为 /list，依 hash 判定页面；#/ 亦为落地路由
            let hash = location.hash || '';
            if (!hash || hash === '#/' || /^#\/list\/all(?:$|[?/])/.test(hash)) return 'home';
            return '';
        },
        isOnlyFolder() {
            for (let i = 0; i < selectedFiles.length; i++) {
                if (selectedFiles[i].file) return false;
            }
            return true;
        },
        async initFerryLink() {
            base.initDefaultConfig();
            base.addFerryLinkStyle();
            pageNum = this.detectPage();
            panInfo = LOCAL_CONFIG.quark;
            Object.freeze && Object.freeze(panInfo);
            this.addButton();
            this.addPageListener();
            base.createTip();
            base.registerMenuCommand();
        }
    };
    let yidong = {
        site: 'yidong',
        convertLinkToAria(link, filename, ua) {
            filename = base.fixFilename(filename);
            return encodeURIComponent(`aria2c "${link}" --out "${filename}" -x 16 -s 16 -k 1M`);
        },
        convertLinkToBC(link, filename, ua) {
            let bc = `AA/${encodeURIComponent(filename)}/?url=${encodeURIComponent(link)}ZZ`;
            return encodeURIComponent(`bc://http/${base.e(bc)}`);
        },
        convertLinkToCurl(link, filename, ua) {
            let terminal = base.settingChoice('setting_terminal_type');
            filename = base.fixFilename(filename);
            return encodeURIComponent(`${terminal !== 'wp' ? 'curl' : 'curl.exe'} -L -C - "${link}" -o "${filename}"`);
        },
        addPageListener() {
            doc.on('click', '.fl-button', async (e) => {
                if ($(e.target).closest('.g-button-menu, .menu').length) return;
                base.loading();
                try { await this.getPCSLink(); } catch (err) { Swal.close(); base.renderErrorPanel('获取下载链接失败：' + (err && err.message || '未知错误'), this); } finally { if (document.querySelector('.swal2-popup.swal2-loading')) Swal.close(); }
            });
        },
        addButton() {
            let $button = $(`<div class="yidong-button fl-button"><svg viewBox="0 0 40 40" width="20" height="20" fill="currentColor" stroke="none" aria-hidden="true" focusable="false"><path d="M19 5h2v1h-2zM18 6h4v1h-4zM18 7h4v1h-4zM18 8h4v1h-4zM18 9h4v1h-4zM18 10h4v1h-4zM18 11h4v1h-4zM18 12h4v1h-4zM18 13h4v1h-4zM18 14h4v1h-4zM18 15h4v1h-4zM18 16h4v1h-4zM18 17h4v1h-4zM12 18h3v1h-3zM18 18h4v1h-4zM25 18h3v1h-3zM12 19h3v1h-3zM18 19h4v1h-4zM25 19h3v1h-3zM12 20h4v1h-4zM18 20h4v1h-4zM24 20h4v1h-4zM13 21h4v1h-4zM18 21h4v1h-4zM23 21h4v1h-4zM14 22h12v1h-12zM14 23h12v1h-12zM15 24h10v1h-10zM16 25h8v1h-8zM17 26h6v1h-6zM5 27h2v1h-2zM18 27h4v1h-4zM33 27h2v1h-2zM4 28h4v1h-4zM19 28h2v1h-2zM32 28h4v1h-4zM4 29h4v1h-4zM32 29h4v1h-4zM4 30h4v1h-4zM32 30h4v1h-4zM4 31h4v1h-4zM32 31h4v1h-4zM4 32h32v1h-32zM4 33h32v1h-32zM4 34h32v1h-32zM5 35h30v1h-30z"></path></svg>下载助手</div>`);
            base.mountWithRetry(() => {
                pageNum = this.detectPage();
                let $toolWrap = $(panInfo.btn.home);
                if (!$toolWrap.length) return false;
                $toolWrap.prepend($button);
                return true;
            }, () => this.detectPage() === 'home');
            this.addPageListener();
        },
        async getFileUrlByOnce(item, index) {
            try {
                if (item.downloadUrl) return {
                    index,
                    downloadUrl: item.downloadUrl
                };
                if (this.detectPage() === 'home') {
                    let body = {
                        "fileId": item.contentID
                    };
                    let time = new Date(+new Date() + 8 * 3600 * 1000).toJSON().substr(0, 19).replace('T', ' ');
                    let key = base.getRandomString(16);
                    let sign = base.getSign(undefined, body, time, key);
                    let res = await base.post(panInfo.pcs[0], body, {
                        'authorization': base.getCookie('authorization'),
                        'caller': 'web',
                        'content-type': "application/json;charset=UTF-8",
                        'CMS-DEVICE': 'default',
                        'mcloud-channel': '1000101',
                        'mcloud-client': '10701',
                        'mcloud-sign': time + "," + key + "," + sign,
                        'mcloud-version': '7.14.2',
                        'x-deviceinfo': '||9|7.17.0|edge||||windows 10||zh-CN|||',
                        'x-huawei-channelsrc': '10000034',
                        'x-inner-ntwk': '2',
                        'x-m4c-caller': 'PC',
                        'x-m4c-src': '10002',
                        'x-svctype': '1',
                        'x-yun-api-version': 'v1',
                        'x-yun-app-channel': '10000034',
                        'x-yun-channel-source': '10000034',
                        'x-yun-client-info': '||9|7.17.0|edge||||windows 10||zh-CN|||||',
                        'x-yun-module-type': '100',
                        'x-yun-svc-type': '1',
                        'x-yun-url-type': '3',
                    });
                    if (res.success) {
                        return {
                            index,
                            downloadUrl: res.data.url
                        };
                    } else {
                        return {
                            index,
                            downloadUrl: '获取下载地址失败，请刷新重试！'
                        };
                    }
                }
                // 移动云盘将 linkID 挂载于页面根实例，其他函数无法获取
                let vueDom = null;
                try { vueDom = document.querySelector('.home-page').__vue__ || null; } catch (e) { }
                let linkId = (vueDom && vueDom.linkID) || '';
                if (!linkId) return { index, downloadUrl: '读不到移动云盘 linkID，请刷新页面后重试' };
                let res = await base.post(panInfo.pcs[1], `linkId=${encodeURIComponent(linkId)}&contentIds=${encodeURIComponent(item.path)}&catalogIds=`, {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    });
                    if (res.code === 0) {
                        return {
                            index,
                            downloadUrl: res.data.redrUrl
                        };
                    } else {
                        return {
                            index,
                            downloadUrl: '获取下载地址失败，请刷新重试！'
                        };
                    }
            } catch (e) {
                return {
                    index,
                    downloadUrl: '获取下载地址失败，请刷新重试！'
                };
            }
        },
        async getPCSLink() {
            selectedFiles = this.getSelectedList();
            if (selectedFiles.length === 0) {
                Swal.close(); return base.renderDownloadPanel([], this);
            }
            if (this.isOnlyFolder()) {
                return message.error('提示：勾选的全是文件夹，脚本仅支持下载文件，请打开文件夹后勾选文件！');
            }
            selectedFiles = selectedFiles.filter(v => v && v.contentID);
            if (selectedFiles.length === 0) {
                return message.error('提示：未获取到文件标识，请刷新页面后重试！');
            }
            let queue = [];
            selectedFiles.forEach((item, index) => {
                queue.push(this.getFileUrlByOnce(item, index));
            });
            const res = await Promise.all(queue);
            res.forEach(val => {
                selectedFiles[val.index].downloadUrl = val.downloadUrl;
            });
            let files = this.normalizeList(selectedFiles);
            base.renderDownloadPanel(files, this);
        },
        normalizeList(list) {
            return list.map(v => ({
                filename: v.contentName || v.coName || '',
                sizeStr: base.sizeFormat(v.contentSize || v.coSize),
                rawSize: v.contentSize || v.coSize || 0,
                dlink: v.downloadUrl && /^https?:\/\//.test(v.downloadUrl) ? v.downloadUrl : '',
                isFolder: !!(v.dirEtag || v.caName),
                raw: v,
            }));
        },
        async sendLinkToRPC(filename, link) {
            let rpc = base._rpcConfig();
            if (!rpc) return 'fail';
            let url = rpc.url;
            let rpcData = {
                id: new Date().getTime(),
                jsonrpc: '2.0',
                method: 'aria2.addUri',
                params: [`token:${rpc.token}`, [link], {
                    dir: rpc.dir,
                    out: base.safeRpcFilename(filename),
                    header: []
                }]
            };
            try {
                let res = await base.post(url, rpcData, {}, '');
                if (res.result) return 'success';
                const why = (res.error && res.error.message) || '';
                base.panelNotice(base.rpcAuthHint(res) || 'RPC 拒绝请求：' + (why || '未知错误（请检查 RPC 密钥与保存路径）'));
                return 'fail';
            } catch (e) {
                const authHint = base.rpcAuthHint(e?.rpcResponse);
                if (authHint) {
                    base.panelNotice(authHint);
                    return 'fail';
                }
                base.panelNotice('无法连接 RPC（' + rpc.domain + ':' + rpc.port + '）' + (e && e.message ? '：' + e.message : '') + '，请确认下载器已启动且 RPC 服务已开启');
                return 'fail';
            }
        },
        getSelectedList() {
            let normalize = (item, vue) => {
                if (!item || typeof item !== 'object') return null;
                if (!item.owner && vue) {
                    try {
                        let root = vue.$root || vue;
                        let s = root && root.$data;
                        if (s) {
                            let owner = s.owner || s.account ||
                                (s.userInfo && (s.userInfo.account || s.userInfo.phone)) ||
                                (s.globalInfo && (s.globalInfo.account || s.globalInfo.phone)) || '';
                            if (owner) item.owner = owner;
                        }
                    } catch (e) {}
                }
                return item;
            };
            let result = [];
            try {
                let vue = document.querySelector(".main_file_list").__vue__;
                let list = vue.selectList;
                if (Array.isArray(list) && list.length) {
                    result = list.map(val => normalize(val.item, vue)).filter(Boolean);
                    if (result.length) return result;
                }
            } catch (e) {}
            try {
                let vueDom = document.querySelector(".home-page").__vue__;
                let fileList = vueDom._computedWatchers.fileList.value;
                let dirList = vueDom._computedWatchers.dirList.value;
                let selectedFileIndex = vueDom.selectedFile;
                let selectedDirIndex = vueDom.selectedDir;
                let selectFileList = fileList.filter((v, i) => {
                    return selectedFileIndex.includes(i);
                });
                let selectDirList = dirList.filter((v, i) => {
                    return selectedDirIndex.includes(i);
                });
                let list = [...selectFileList, ...selectDirList];
                if (list.length) {
                    result = list.map(v => normalize(v, vueDom)).filter(Boolean);
                    if (result.length) return result;
                }
            } catch (e) {}
            try {
                let containers = document.querySelectorAll('.main_file_list, [class*="file-list"], [class*="fileList"], .file-box, .home-page');
                let markSelectors = ['[class*="selected"]', '[class*="checked"]', 'input[type="checkbox"]:checked'];
                containers.forEach(container => {
                    markSelectors.forEach(sel => {
                        container.querySelectorAll(sel).forEach(dom => {
                            let vue = dom.__vue__ || (dom.parentElement && dom.parentElement.__vue__) ||
                                (dom.closest && dom.closest('[class*="item"]') && dom.closest('[class*="item"]').__vue__);
                            if (!vue) return;
                            let item = vue.item || vue.fileData || vue.info ||
                                (vue.$props && (vue.$props.item || vue.$props.file || vue.$props.data));
                            if (!item && vue.$data) {
                                item = vue.$data.item || vue.$data.fileData || vue.$data.info;
                            }
                            item = normalize(item, vue);
                            if (item && !result.includes(item)) result.push(item);
                        });
                    });
                });
                if (result.length) return result;
            } catch (e) {}
            return [];
        },
        detectPage() {
            let path = location.pathname, hash = location.hash || '';
            if (/^\/w/.test(path)) {
                if (/^#\/(recyclebin|recycle)/.test(hash)) return '';
                return 'home';
            }
            return '';
        },
        isOnlyFolder() {
            for (let i = 0; i < selectedFiles.length; i++) {
                let v = selectedFiles[i] || {};
                if (v.kind === 'folder' || v.folder === true || v.isFolder === true || v.contentType === 'folder' || v.contentType === 'dir') continue;
                return false;
            }
            return true;
        },
        async initFerryLink() {
            base.initDefaultConfig();
            base.addFerryLinkStyle();
            pageNum = this.detectPage();
            panInfo = LOCAL_CONFIG.yidong;
            Object.freeze && Object.freeze(panInfo);
            this.addButton();
            base.createTip();
            base.registerMenuCommand();
        }
    };
    let ctfile = {
        site: 'ctfile',
        convertLinkToAria(link, filename, ua) {
            filename = base.fixFilename(filename);
            return encodeURIComponent(`aria2c "${link}" --out "${filename}" -x 16 -s 16 -k 1M`);
        },
        convertLinkToBC(link, filename, ua) {
            let bc = `AA/${encodeURIComponent(filename)}/?url=${encodeURIComponent(link)}ZZ`;
            return encodeURIComponent(`bc://http/${base.e(bc)}`);
        },
        convertLinkToCurl(link, filename, ua) {
            let terminal = base.settingChoice('setting_terminal_type');
            filename = base.fixFilename(filename);
            return encodeURIComponent(`${terminal !== 'wp' ? 'curl' : 'curl.exe'} -L -C - "${link}" -o "${filename}"`);
        },
        addPageListener() {
            doc.on('click', '.fl-button', async (e) => {
                if ($(e.target).closest('.g-button-menu, .menu').length) return;
                base.loading();
                try { await this.getPCSLink(); } catch (err) { Swal.close(); base.renderErrorPanel('获取下载链接失败：' + (err && err.message || '未知错误'), this); } finally { if (document.querySelector('.swal2-popup.swal2-loading')) Swal.close(); }
            });
        },
        addButton() {
            if (!pageNum) return;
            if (pageNum === 'drive') {
                this._mountDriveBtn();          // 先进页面就挂一次，工具栏已就绪时不用等 DOM 变动
                base.watchDom(() => {
                    if ($('.fl-button').length) return;
                    this._mountDriveBtn();
                });
                return;
            }
            let cls = pageNum === 'dir' ? 'ctfile-button ctfile-button-sm fl-button' : 'ctfile-button fl-button';
            let $button = $(`<div class="${cls}" title="下载助手">${BTN_ICON}下载助手</div>`);
            let mount = pageNum === 'dir' ? '.ct-bulk-bar .ct-actions' : '.ct-download-zone .ct-actions';
            base.listenElement(mount, () => {
                $('.fl-button').length === 0 && $(mount).prepend($button);
            });
        },
        _uploadBtn() {
            let $hit = $('button, a, [role="button"], [class*=btn]').filter(function () {
                if (this.hidden || /none/i.test(String(this.style && this.style.display))) return false;
                if ($(this).closest('[hidden], [aria-hidden="true"]:not(body > *)').length) return false;
                if ($(this).find('button, a, [role="button"]').length) return false;
                return /^(上传|上传文件|Upload)$/i.test($(this).text().replace(/\s+/g, ''));
            }).first();
            return $hit.length ? $hit : null;
        },
        _mountDriveBtn() {
            if ($('.fl-button').length) return true;    // 已经挂过，别重复插
            let $up = this._uploadBtn();
            if (!$up) return false;         // 工具栏还没渲染出来，等 DOM 变动再挂
            let up = $up[0], cs = getComputedStyle(up);
            let $btn = $(ROW_BUTTON).css({
                '--fl-h': cs.height === 'auto' ? '' : cs.height,
                '--fl-bg': cs.backgroundColor,
                '--fl-fg': cs.color,
                '--fl-bd': cs.borderTopColor,
                '--fl-r': cs.borderTopLeftRadius || '8px',
                '--fl-fs': cs.fontSize,
                '--fl-fw': cs.fontWeight,
            });
            let group = up.closest('.ct-btn-split');
            let anchor = group;
            if (!anchor) {
                let sib = up.nextElementSibling;
                let compact = !!sib && (sib.getBoundingClientRect().left - up.getBoundingClientRect().right) < 2;
                anchor = compact ? up.parentElement : up;
            }
            if (!anchor) return false;
            $btn.css('margin-right', '0px');
            anchor.before($btn[0]);
            let gap = anchor.getBoundingClientRect().left - $btn[0].getBoundingClientRect().right;
            if (gap < 2) {
                let ref = anchor.nextElementSibling;
                let ml = ref ? parseFloat(getComputedStyle(ref).marginLeft) || 0 : 0;
                $btn.css('margin-right', (ml > 0 ? ml : 8) + 'px');
            }
            return true;
        },
        _watchHash() {
            window.addEventListener('hashchange', () => {
                driveTrace.body = '';
                pageNum = this.detectPage();
                if (pageNum === 'drive') {
                    if (!$('.ctfile-button.fl-button').length) this._mountDriveBtn();
                    return;
                }
                $('.ctfile-button.fl-button').remove();
            });
        },
        // 分享页 /f/<id> 与目录页 /d/<id>，提取码均位于 ?p=
        _shareRef() {
            let m = /^\/(f|d)\/([^/?#]+)/.exec(location.pathname);
            let pass = '';
            try { pass = new URLSearchParams(location.search).get('p') || ''; } catch (e) { }
            if (!pass && m) pass = this._localPass('passcode', m[2]);
            return { type: m ? m[1] : '', id: m ? m[2] : '', pass };
        },
        // 提取码与通行证均由页面写入本地存储，按 :<分享 id> 后缀查找
        _localPass(prefix, id) {
            let tail = ':' + id;
            for (let i = 0; i < localStorage.length; i++) {
                let key = '';
                try { key = localStorage.key(i) || ''; } catch (e) { }
                if (key.indexOf(prefix) !== 0 || key.slice(-tail.length) !== tail) continue;
                let raw = '';
                try { raw = localStorage.getItem(key) || ''; } catch (e) { }
                try {
                    let o = JSON.parse(raw);
                    let v = (o && (o.pass || o.value)) || '';
                    if (v) return v;
                } catch (e) { }
            }
            return '';
        },
        async getPCSLink() {
            let ref = this._shareRef();
            if (!ref.id) return this.detectPage() === 'drive' ? this._driveLink() : base.renderErrorPanel('仅支持文件分享页、目录页与个人网盘页', this);
            return ref.type === 'd' ? this._dirLink(ref) : this._fileLink(ref);
        },
        // 扩展后台发出的请求缺少来源，须从页面上下文发送
        async _drivePost(path, body) {
            let tk = '';
            try { tk = sessionStorage.getItem('ctfile_basic_token') || ''; } catch (e) { }
            if (!tk) throw new Error('读不到登录凭证，请刷新页面后重试');
            let ext = /^https?:/i.test(path);
            let url = ext ? String(path) : ('https://api.ctfile.com' + path);
            if (ext && !/^https:\/\/(?:[\w-]+\.)*ctfile\.com(?=\/|$)/i.test(url)) throw new Error('拒绝向非城通地址发送凭证');
            let headers = { 'content-type': 'application/json', 'authorization': 'Bearer ' + tk };
            let pw = (typeof unsafeWindow !== 'undefined' && unsafeWindow) ? unsafeWindow : null;
            if (pw && typeof pw.fetch === 'function') {
                let r = await pw.fetch(url, { method: 'POST', headers: headers, body: JSON.stringify(body), credentials: 'include' });
                let j = null;
                try { j = await r.json(); } catch (e) { }
                if (!j) throw new Error('HTTP ' + r.status);
                if (r.status >= 400 && !j.code) j.code = r.status;
                return j;
            }
            return base.post(url, body, headers);
        },
        // 先尝试 stream，失败后再走授权链路
        async _driveUrls(space, items) {
            let ws = space.id || space.workspace_id || space.space_id;
            let out = {};
            for (let i = 0; i < items.length; i++) {
                let it = items[i];
                if (items.length > 1) base.tipLoading('正在获取下载链接 ' + (i + 1) + '/' + items.length + '…');
                let fid = this._fid(it).replace(/^f/, '');
                try {
                    let r = await this._drivePost('/v4/file/browse/stream', { workspace_id: ws, file_id: fid });
                    let f = (r && r.file) || (r && r.data && r.data.file) || {};
                    let url = f.downurl || f.download_url || '';
                    if (url && !this._deadLink(url)) {
                        out[this._fid(it)] = url;
                        if (f.headers) driveHdrs[url] = f.headers;
                    }
                } catch (e) {
                    console.warn('[FerryLink] ctfile stream 失败：', fid, e && e.message);
                }
            }
            if (Object.keys(out).length) return out;
            let ids = items.map(it => this._fid(it)).join(',');
            let auth = await this._drivePost('/v4/file/browse/create-download-auth', { workspace_id: ws, ids: ids });
            let a = (auth && auth.data) || auth || {};
            let sig = a.download_signature || '';
            if (!sig) throw new Error('下载授权失败：' + String(JSON.stringify(auth)).slice(0, 120));
            let list = await this._drivePost('/v4/file/browse/download-list', {
                userid: a.userid, downuid: a.downuid, ids: a.ids || ids,
                workspace_id: a.workspace_id || ws, expires_at: a.expires_at,
                download_signature: sig, cursor: '', limit: 500
            });
            this._lastList = list;
            let ld = (list && list.data) || list || {};
            let rows = ld.results || ld.items || [];
            for (let i = 0; i < rows.length; i++) {
                let r = rows[i] || {};
                if (rows.length > 1) base.tipLoading('正在换取下载地址 ' + (i + 1) + '/' + rows.length + '…');
                let sign = r.download_sign || r.sign || '';
                if (!sign) continue;
                let u = await this._drivePost('/v4/file/browse/fetch-url-direct', { download_sign: sign, carrier: 0 });
                let ud = (u && u.data) || u || {};
                let url = ud.download_url || ud.downurl || '';
                let key = String(r.fid || r.file_id || '');
                if (url && !out[key] && !this._deadLink(url)) {
                    out[key] = url;
                    if (ud.headers) driveHdrs[url] = ud.headers;
                }
                this._lastFetch = u;
            }
            return out;
        },
        async _driveLink() {
            let picked = this._driveCheckedNames();
            if (!picked.length) return base.renderDownloadPanel([], this);   // 没勾选就给空面板，和其余六家一致
            let spaces = await this._driveSpaces();
            if (!spaces.length) return base.renderErrorPanel('读不到网盘空间，请刷新页面后重试', this);
            let space = spaces[0], items = [];
            this._lastFetch = this._lastList = null;
            for (let i = 0; i < spaces.length && i < 3; i++) {
                let got = [];
                try {
                    got = (await this._driveList(spaces[i])).filter(it => this._isDriveFile(it) && this._fid(it));
                } catch (e) {
                    console.warn('[FerryLink] ctfile 空间取列表失败：', spaces[i], e && e.message);
                }
                if (got.length) { space = spaces[i]; items = got; break; }
            }
            let hit = items.filter(it => {
                let n = this._name(it);
                return n && picked.indexOf(n) !== -1;
            });
            if (hit.length) items = hit;
            else if (items.length) return base.renderErrorPanel('勾选的文件不在本页，或全是文件夹', this, '确认');
            if (!items.length) return base.renderErrorPanel('当前目录没有可取的文件，请先进入子文件夹', this);
            if (items.length >= 100) return base.renderErrorPanel('当前目录文件过多，请进入子文件夹后再试', this);
            let ids = items.map(it => this._fid(it));
            let byId = {}, dl = null;
            try {
                dl = await this._drivePost('/v4/file/browse/direct-link', {
                    workspace_id: space.id || space.workspace_id || space.space_id, file_ids: ids.join(',')
                });
                let urls = (dl && dl.direct_urls) || (dl && dl.data && dl.data.direct_urls) || [];
                urls.forEach(u => {
                    byId[this._fid(u, true)] = u.url || '';
                    if (u.headers) driveHdrs[u.url] = u.headers;
                });
            } catch (e) {
                console.warn('[FerryLink] ctfile 直链接口失败，改走下载链路：', e && e.message);
            }
            // 无签名的 ctcontents 地址不可用，继续查找其他方式
            let gotReal = Object.keys(byId).some(k => byId[k] && !this._deadLink(byId[k]));
            if (!gotReal) {
                let alt = {};
                try { alt = await this._driveUrls(space, items); } catch (e) {
                    console.warn('[FerryLink] ctfile 换链失败：', e && e.message);
                }
                Object.keys(alt).forEach(k => {
                    if (!byId[k] || this._deadLink(byId[k])) byId[k] = alt[k];
                });
            }
            let list = items.map(it => {
                let fid = this._fid(it);
                let link = byId[fid] || byId[fid.replace(/^f/, '')] || '';
                return this._fileRow({ file_name: this._name(it), file_size: it.size || it.file_size || it.size_bytes }, link, it);
            });
            if (list.every(f => !f.dlink || this._deadLink(f.dlink))) {
                // 签名与请求头均属临时凭证，回显前按字段脱敏
                let raw = String(JSON.stringify(this._lastFetch || this._lastList || dl || {}, (k, v) => {
                    if (typeof v === 'string') {
                        if (/(sign|token|cookie|auth|secret|passwd|password|pwd|session|jwt|apikey|credential)/i.test(k)) return '…';
                        return v.replace(/https?:\/\/[^\s"']+/gi, (u) => {
                            const cut = u.search(/[?#]/);
                            const head = (cut > 0 ? u.slice(0, cut) : u).replace(/\/\/[^/@\s]+@/, '//…@');
                            return cut > 0 ? head + '…' : head;
                        });
                    }
                    return v;
                })).slice(0, 200);
                return base.renderErrorPanel('城通个人网盘取不到可用地址。接口原文：' + raw, this);
            }
            base.renderDownloadPanel(list, this);
        },
        // orderby 仅接受服务端枚举值，取值错误将返回空页，故逐一尝试
        // 页面请求的参数最准确，仅修改分页
        _driveReplay(root) {
            if (!driveTrace.url || !driveTrace.body) return null;
            try {
                let body = JSON.parse(driveTrace.body);
                if (!body || typeof body !== 'object') return null;
                body.start = 0;
                body.pagesize = 100;
                if (body.folder_id === undefined && root) body.folder_id = root;
                return body;
            } catch (e) {
                return null;
            }
        },
        // 根目录不为 '0'，须先查询真实 folder id
        async _driveRoot(space) {
            let ws = space.id || space.workspace_id || space.space_id;
            let pick = (o) => {
                let d = (o && o.data) || o || {};
                let f = d.folder || d.root || d.current || (o && o.folder) || {};
                let v = String(f.fid || f.id || f.folder_id || '');
                return /^d?\d+$/.test(v) ? v : '';
            };
            try {
                let v = pick(await this._drivePost('/v4/file/browse/folder-tree', { workspace_id: ws }));
                if (v) return v;
            } catch (e) { }
            try {
                let v = pick(await this._drivePost('/v4/file/browse/find-by-path', { workspace_id: ws, path: '/' }));
                if (v) return v;
            } catch (e) { }
            return '';
        },
        async _driveList(space) {
            if (driveTrace.url && driveTrace.body) {
                try {
                    let b = JSON.parse(driveTrace.body);
                    if (b && typeof b === 'object') {
                        b.start = 0;
                        let res = await this._drivePost(driveTrace.url, b);
                        let items = this._driveItems(res);
                        if (items.length) return items;
                    }
                } catch (e) {
                    console.warn('[FerryLink] ctfile 照抄页面请求失败：', e && e.message);
                }
            }
            let root = await this._driveRoot(space);
            if (!root) console.warn('[FerryLink] ctfile 换不到根目录 id，退回 0：', space);
            let ws = space.id || space.workspace_id || space.space_id;
            let folders = [this._driveFolder()].filter(f => f !== '0').concat(root ? [root] : ['d0', null]);
            let plan = [this._driveReplay(root)];
            folders.forEach(f => {
                plan.push({ orderby: 'new', folder_id: f });
                plan.push({ orderby: 'date', folder_id: f });
            });
            plan = plan.filter(Boolean);
            let last = null, err = null;
            for (let i = 0; i < plan.length; i++) {
                let body = Object.assign({
                    workspace_id: space.id || space.workspace_id || space.space_id,
                    folder_id: this._driveFolder(), filter: 'all', keyword: '', start: 0, pagesize: 100
                }, plan[i]);
                let res;
                try {
                    res = await this._drivePost('/v4/file/browse/list', body);
                } catch (e) {
                    err = e;
                    continue;
                }
                last = res;
                if (res && res.code && res.code !== 200) {
                    err = new Error(res.msg || ('城通返回 ' + res.code));
                    continue;
                }
                let items = this._driveItems(res);
                if (items.length) {
                    return items;
                }
            }
            if (!last && err) throw err;
            console.warn('[FerryLink] ctfile 列表始终为空：', space);
            return [];
        },
        // 文件夹在城通以 fid 首字母 d 标记，无其他字段可依赖
        _isDriveFile(it) {
            let raw = String((it && (it.fid || it.file_id || it.id)) || '');
            if (!raw || /^d/.test(raw)) return false;
            return !(it.kind === 'folder' || it.type === 'folder' || it.is_dir || it.is_folder || it.ext === 'folder');
        },
        async _driveSpaces() {
            let kind = (location.hash.match(/#\/(public|private)/) || [])[1] || 'public';
            let res = await this._drivePost('/v4/workspace/manage/list', { start: 0, pagesize: 100 });
            let spaces = (res && res.workspaces) || (res && res.data && res.data.workspaces) || [];
            let kof = s => s.kind || s.type || s.workspace_type || '';
            let hit = spaces.filter(s => kof(s) === kind);
            let rest = spaces.filter(s => kof(s) !== kind);
            if (!hit.length && spaces.length) console.warn('[FerryLink] ctfile 没有 ' + kind + ' 空间，依次试：', spaces);
            return hit.concat(rest);
        },
        _driveFolder() {
            let m = location.hash.match(/#\/(?:public|private)\/(\d+)/);
            return m ? m[1] : '0';
        },
        // 无签名地址不可用，携带 cts/ctk/chk 的方为真实直链
        _deadLink(u) {
            let v = String(u || '');
            if (!v) return true;
            return /ctcontents\.com/.test(v) && !/[?&](ctk|chk|cts)=/.test(v);
        },
        _driveCheckedNames() {
            let names = [];
            let push = (el) => {
                let t = $(el).text().replace(/\s+/g, ' ').trim();
                if (t && names.indexOf(t) === -1) names.push(t);
            };
            $('input[type=checkbox], input[type=radio]').filter(function () { return this.checked; }).each(function () {
                let n = $(this).attr('aria-label');
                if (n) { if (names.indexOf(n) === -1) names.push(n); return; }
                let row = $(this).closest('tr, li, [role=row], [class*=row], [class*=item], [class*=card]');
                if (row.length) push(row[0]);
            });
            $('[aria-selected="true"], .is-selected, .selected, .is-checked').each(function () { push(this); });
            return names.slice(0, 40);
        },
        // 文件数组位于 data 中，字段名各版本不同，逐一尝试多种写法
        _driveItems(res) {
            let d = (res && res.data) || {};
            let cands = [d.results, d.files, d.items, d.list, d.rows,
                res && res.results, res && res.files, res && res.items, res && res.list, res && res.rows];
            for (let i = 0; i < cands.length; i++) if (Array.isArray(cands[i]) && cands[i].length) return cands[i];
            return [];
        },
        _fid(it, raw) {
            let v = it && (it.fid || it.file_id || it.id);
            if (v === undefined || v === null || v === '') return '';
            v = String(v);
            return raw || /^f/.test(v) ? v : 'f' + v;
        },
        _name(it) {
            return (it && (it.name || it.file_name || it.filename)) || '';
        },
        // 尺寸存在字节数与 "37.92 MB" 两种表示
        _sizeOf(v) {
            if (typeof v === 'number') return v;
            let m = String(v == null ? '' : v).match(/^([\d.]+)\s*([KMGT]?B)?/i);
            if (!m) return 0;
            let unit = { B: 1, KB: 1024, MB: 1048576, GB: 1073741824, TB: 1099511627776 };
            return Math.round((parseFloat(m[1]) || 0) * (unit[(m[2] || 'B').toUpperCase()] || 1));
        },
        // 文件信息与通行证一次取回
        async _resource(ref, ap) {
            let url = 'https://api2.ctfile.com/url/resource?kind=file&id=' + encodeURIComponent(ref.id)
                + '&folder_id=0&fk=&passcode=' + encodeURIComponent(ref.pass) + '&type_id=0'
                + (ap ? '&access_pass=' + encodeURIComponent(ap) : '');
            let res = await base.get(url);
            let d = (res && res.data) || {};
            return { code: (res && res.code) || 0, msg: (res && (res.msg || res.message)) || '', file: d.file || null, pass: d.access_pass || ap || '' };
        },
        async _fileLink(ref) {
            let ap = this._localPass('access-pass', ref.id);
            if (!ap) return base.renderErrorPanel('读不到页面凭证，刷新页面后重试', this);
            let r = await this._resource(ref, ap);
            let info = r.file;
            if (!info || !info.file_chk) return base.renderErrorPanel('读取文件信息失败：' + (r.msg || ('城通返回 ' + r.code)), this);
            let link = await this._linkOf({ kind: 'file', id: ref.id, folder_id: '0', fk: '', passcode: ref.pass, type_id: '0', access_pass: r.pass }, info.verifycode, {
                file_id: info.file_id, userid: info.userid, file_chk: info.file_chk, start_time: info.start_time, wait_seconds: info.wait_seconds
            });
            if (!link) return base.renderErrorPanel('取不到下载地址，请重试', this);
            base.renderDownloadPanel([this._fileRow(info, link)], this);
        },
        async _dirLink(ref) {
            let rows = await this._listing(ref);
            let files = rows.filter(r => r.kind === 'file' && r.original_file);
            if (!files.length) return base.renderErrorPanel('目录里没有可取的文件，请先进入子文件夹', this);
            let picked = this._checkedRowIds();
            if (picked.length) files = files.filter(r => picked.indexOf(r.id) !== -1);
            if (!files.length) return base.renderErrorPanel('勾选的文件不在本页，或全是文件夹', this);
            if (files.length > 40) return base.renderErrorPanel('一次最多取 40 个文件，当前 ' + files.length + ' 个，请勾选后再试', this);
            let list = [];
            for (let i = 0; i < files.length; i++) {
                let r = files[i];
                if (files.length > 1) base.tipLoading('正在获取下载链接 ' + (i + 1) + '/' + files.length + '…');
                let hrefId = (String(r.href || '').match(/#\/f\/(.+)$/) || [])[1];
                let link = hrefId ? await this._linkOf({ kind: 'file', id: hrefId, folder_id: '0', fk: '', passcode: ref.pass, type_id: '0' }, r.verifycode, r.original_file) : '';
                list.push(this._fileRow({ file_name: r.name, file_size: r.size_bytes }, link, r));
            }
            base.renderDownloadPanel(list, this);
        },
        async _listing(ref) {
            let rows = [];
            for (let page = 0; page < 5; page++) {
                let res = await base.get('https://api.ctfile.com/url/listing?kind=dir&id=' + encodeURIComponent(ref.id) + '&folder_id=0&fk=&passcode=' + encodeURIComponent(ref.pass) + '&type_id=0&start=' + rows.length + '&length=200&search=');
                if (res && res.code && res.code !== 200) throw new Error(res.msg || ('城通返回 ' + res.code));
                let d = res && res.data;
                let batch = (d && d.rows) || [];
                rows = rows.concat(batch);
                if (!batch.length || !d.hasMore) break;
            }
            return rows;
        },
        // 后台直接发送缺少 Origin 会被拒绝，改为在页面内发送
        async _linkOf(context, verifycode, original) {
            let body = { context: context, app: false, verifycode: String(verifycode || ''), original_file: original, carrier: 0 };
            let pw = (typeof unsafeWindow !== 'undefined' && unsafeWindow) ? unsafeWindow : window;
            if (!pw || typeof pw.fetch !== 'function') throw new Error('读不到页面环境，刷新页面后重试');
            let r = await pw.fetch('https://api.ctfile.com/url/download', {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify(body),
            });
            let res = null;
            try { res = await r.json(); } catch (e) { }
            if (!res) throw new Error('HTTP ' + r.status);
            let d = res.data || res;
            return d.downurl || d.url || d.download_url || '';
        },
        _fileRow(info, link, raw) {
            let bytes = this._sizeOf(info.file_size);
            return {
                filename: info.file_name || '',
                sizeStr: base.sizeFormat(bytes),
                rawSize: bytes,
                dlink: link || '',
                isFolder: false,
                raw: raw || info,
            };
        },
        _checkedRowIds() {
            let ids = [];
            $('tr[data-row-id] input[type=checkbox]').each(function () {
                if (this.checked) ids.push($(this).closest('tr').attr('data-row-id'));
            });
            return ids.filter(Boolean);
        },
        async sendLinkToRPC(filename, link) {
            let rpc = base._rpcConfig();
            if (!rpc) return 'fail';
            let url = rpc.url;
            let rpcData = {
                id: new Date().getTime(),
                jsonrpc: '2.0',
                method: 'aria2.addUri',
                params: [`token:${rpc.token}`, [link], {
                    dir: rpc.dir,
                    out: base.safeRpcFilename(filename),
                    header: []
                }]
            };
            try {
                let res = await base.post(url, rpcData, {}, '');
                if (res.result) return 'success';
                const why = (res.error && res.error.message) || '';
                base.panelNotice(base.rpcAuthHint(res) || 'RPC 拒绝请求：' + (why || '未知错误（请检查 RPC 密钥与保存路径）'));
                return 'fail';
            } catch (e) {
                const authHint = base.rpcAuthHint(e?.rpcResponse);
                if (authHint) {
                    base.panelNotice(authHint);
                    return 'fail';
                }
                base.panelNotice('无法连接 RPC（' + rpc.domain + ':' + rpc.port + '）' + (e && e.message ? '：' + e.message : '') + '，请确认下载器已启动且 RPC 服务已开启');
                return 'fail';
            }
        },
        detectPage() {
            let m = /^\/(f|d)\//.exec(location.pathname);
            if (m) return m[1] === 'd' ? 'dir' : 'file';
            if (/#\/(public|private)/.test(location.hash)) return 'drive';
            // 页面脚本稍后才补充 hash，域名已足以表明为个人网盘
            if (/(^|\.)drive\.ctfile\.com$/.test(location.host)) return 'drive';
            return '';
        },
        async initFerryLink() {
            base.initDefaultConfig();
            base.addFerryLinkStyle();
            pageNum = this.detectPage();
            panInfo = {};
            this.addButton();
            this.addPageListener();
            base.createTip();
            base.registerMenuCommand();
            this._watchHash();
        }
    };
    let guangya = {
        site: 'guangya',
        // 登录态键名随机化，按值检索 access_token
        _token() {
            let token = '';
            try {
                for (let i = 0; i < localStorage.length; i++) {
                    let raw = localStorage.getItem(localStorage.key(i));
                    if (!raw || raw.charAt(0) !== '{') continue;
                    let val;
                    try { val = JSON.parse(raw); } catch (e) { continue; }
                    if (val && typeof val.access_token === 'string' && val.access_token) token = val.access_token;
                }
            } catch (e) { /* storage unavailable */ }
            return token;
        },
        // 选中项仅存于虚拟列表 props
        _table() {
            let anchors = [
                document.querySelector('.swangpan-file-list__root[data-ui="file-list"]'),
                document.querySelector('.swangpan-file-list-table__row'),
            ];
            for (let el of anchors) {
                if (!el) continue;
                let key = Object.keys(el).find(k => k.indexOf('__reactFiber$') === 0 || k.indexOf('__reactInternalInstance$') === 0);
                let node = key ? el[key] : null;
                for (let i = 0; node && i < 20; i++) {
                    let props = node.memoizedProps;
                    if (props && Array.isArray(props.selectedItems) && Array.isArray(props.dataSource)) return props;
                    node = node.return;
                }
            }
            return null;
        },
        getSelectedList() {
            try {
                let table = this._table();
                if (!table) return [];
                let ids = table.selectedItems.map(String);
                // 最近页以 collectionId 为键，需展开 actionDetails
                let recent = /^#\/home\/recent(\/|$)/.test(location.hash), key = recent ? 'collectionId' : 'fileId';
                let rows = table.dataSource.filter(f => ids.indexOf(String(f[key])) !== -1);
                return recent ? rows.reduce((a, r) => a.concat(r.actionDetails || [r]), []) : rows;
            } catch (e) { return []; }
        },
        isOnlyFolder() {
            return selectedFiles.length > 0 && selectedFiles.every(f => f.resType === 2);
        },
        _headers(token) {
            return {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token,
            };
        },
        // 失败返回 false，不抛出异常
        async _renameFile(fileId, newName, token) {
            try {
                let res = await base.post(panInfo.pcs['1'], { fileId: fileId, newName: newName }, this._headers(token));
                if (!res) return false;
                return res.code === 0 || res.msg === 'success';
            } catch (e) {
                return false;
            }
        },
        // 视频接口仅校验扩展名，大文件可临时改为 .mp4 取链
        async _bigFileUrl(item, token) {
            let name = item.fileName || '';
            let renamed = false;
            try {
                if (!/\.mp4$/i.test(name)) {
                    if (!name) return '';
                    // 响应可能丢失，按已改名处理
                    renamed = true;
                    if (!(await this._renameFile(item.fileId, name + '.mp4', token))) return '';
                }
                let detail = await base.post(panInfo.pcs['2'], { fileId: item.fileId }, this._headers(token));
                let gcid = detail && detail.data && detail.data.fileInfo ? detail.data.fileInfo.gcid : '';
                if (!gcid) return '';
                let vod = await base.post(panInfo.pcs['3'], { fileId: item.fileId, gcid: gcid }, this._headers(token));
                if (vod && vod.data && vod.data.signedURL) return vod.data.signedURL;
                return '';
            } catch (e) {
                return '';
            } finally {
                // 还原原名，失败重试一次
                if (renamed) {
                    let back = await this._renameFile(item.fileId, name, token);
                    if (!back) back = await this._renameFile(item.fileId, name, token);
                    if (!back) base.panelNotice('文件名恢复失败，请手动改回：' + name, 'error');
                }
            }
        },
        async getFileUrlByOnce(item, index, token) {
            try {
                if (+item.fileSize > 10 * 1024 * 1024) {
                    let big = await this._bigFileUrl(item, token);
                    if (big && /^https?:\/\//.test(big)) return { index, downloadUrl: big };
                }
                let res = await base.post(panInfo.pcs[0], { fileId: item.fileId }, this._headers(token));
                if (res && res.data && res.data.signedURL) return { index, downloadUrl: res.data.signedURL };
                return { index, downloadUrl: (res && res.msg) || '获取下载地址失败，请刷新重试' };
            } catch (e) {
                return { index, downloadUrl: '获取下载地址失败：' + (e && e.message || '网络错误') };
            }
        },
        async getPCSLink() {
            selectedFiles = this.getSelectedList();
            if (selectedFiles.length === 0) {
                Swal.close(); return base.renderDownloadPanel([], this);
            }
            if (this.isOnlyFolder()) {
                Swal.close(); return message.error('提示：勾选的全是文件夹，请进入文件夹后选择文件！');
            }
            // 以 resType 判定文件夹
            selectedFiles = selectedFiles.filter(f => !(f && f.resType === 2));
            let token = this._token();
            if (!token) return message.error('提示：登录凭证获取失败，请先登录后刷新页面！');
            // 大文件串行，避免并发改名
            const BATCH = 15, BIG_LIMIT = 10 * 1024 * 1024;
            let smallIdx = [], bigIdx = [];
            selectedFiles.forEach((f, i) => { (+f.fileSize > BIG_LIMIT ? bigIdx : smallIdx).push(i); });
            for (let k = 0; k < smallIdx.length; k += BATCH) {
                let idxs = smallIdx.slice(k, k + BATCH);
                let got = await Promise.all(idxs.map((i) => this.getFileUrlByOnce(selectedFiles[i], i, token)));
                got.forEach(val => { selectedFiles[val.index].downloadUrl = val.downloadUrl; });
                if (k + BATCH < smallIdx.length) await base.sleep(1000);
            }
            for (let n = 0; n < bigIdx.length; n++) {
                let i = bigIdx[n];
                let val = await this.getFileUrlByOnce(selectedFiles[i], i, token);
                selectedFiles[i].downloadUrl = val.downloadUrl;
                if (n + 1 < bigIdx.length) await base.sleep(300);
            }
            base.renderDownloadPanel(this.normalizeList(selectedFiles), this);
        },
        normalizeList(list) {
            return list.map(v => ({
                filename: v.fileName || '',
                sizeStr: base.sizeFormat(v.fileSize),
                rawSize: +v.fileSize || 0,
                dlink: v.downloadUrl || '',
                isFolder: v.resType === 2,
                raw: v,
            }));
        },
        convertLinkToAria(link, filename, ua) {
            filename = base.fixFilename(filename);
            return encodeURIComponent(`aria2c "${link}" --out "${filename}" -x 16 -s 16 -k 1M`);
        },
        convertLinkToBC(link, filename, ua) {
            let bc = `AA/${encodeURIComponent(filename)}/?url=${encodeURIComponent(link)}ZZ`;
            return encodeURIComponent(`bc://http/${base.e(bc)}`);
        },
        convertLinkToCurl(link, filename, ua) {
            let terminal = base.settingChoice('setting_terminal_type');
            filename = base.fixFilename(filename);
            return encodeURIComponent(`${terminal !== 'wp' ? 'curl' : 'curl.exe'} -L -C - "${link}" -o "${filename}"`);
        },
        async sendLinkToRPC(filename, link) {
            let rpc = base._rpcConfig();
            if (!rpc) return 'fail';
            let url = rpc.url;
            let rpcData = {
                id: new Date().getTime(),
                jsonrpc: '2.0',
                method: 'aria2.addUri',
                params: [`token:${rpc.token}`, [link], {
                    dir: rpc.dir,
                    out: base.safeRpcFilename(filename),
                    header: []
                }]
            };
            try {
                let res = await base.post(url, rpcData, {}, '');
                if (res.result) return 'success';
                const why = (res.error && res.error.message) || '';
                base.panelNotice(base.rpcAuthHint(res) || 'RPC 拒绝请求：' + (why || '未知错误（请检查 RPC 密钥与保存路径）'));
                return 'fail';
            } catch (e) {
                const authHint = base.rpcAuthHint(e?.rpcResponse);
                if (authHint) {
                    base.panelNotice(authHint);
                    return 'fail';
                }
                base.panelNotice('无法连接 RPC（' + rpc.domain + ':' + rpc.port + '）' + (e && e.message ? '：' + e.message : '') + '，请确认下载器已启动且 RPC 服务已开启');
                return 'fail';
            }
        },
        addPageListener() {
            doc.on('click', '.fl-button', async (e) => {
                if ($(e.target).closest('.ant-dropdown, .ant-dropdown-menu').length) return;
                base.loading();
                try { await this.getPCSLink(); } catch (err) { Swal.close(); base.renderErrorPanel('获取下载链接失败：' + (err && err.message || '未知错误'), this); } finally { if (document.querySelector('.swal2-popup.swal2-loading')) Swal.close(); }
            });
        },
        addButton() {
            let $button = $(
                '<button type="button" class="ant-btn guangya-button fl-button">' +
                '<span class="ant-btn-icon"><span role="img" aria-label="download" class="swangpan-icon swangpan-icon-download" style="display:inline-flex;line-height:0">' +
                '<svg width="1em" height="1em" fill="none" viewBox="0 0 18 18"><path fill="currentColor" d="M13.134 4.25a4.25 4.25 0 0 1 4.25 4.25V12a4.75 4.75 0 0 1-4.75 4.75h-7A4.75 4.75 0 0 1 .884 12V8.5a4.25 4.25 0 0 1 4.25-4.25.75.75 0 0 1 0 1.5 2.75 2.75 0 0 0-2.75 2.75V12a3.25 3.25 0 0 0 3.25 3.25h7a3.25 3.25 0 0 0 3.25-3.25V8.5a2.75 2.75 0 0 0-2.75-2.75.75.75 0 0 1 0-1.5M9 1.25a.75.75 0 0 1 .75.75v9.19l1.72-1.72a.75.75 0 1 1 1.06 1.06l-3 3a.75.75 0 0 1-1.06 0l-3-3a.75.75 0 1 1 1.06-1.06l1.72 1.72V2A.75.75 0 0 1 9 1.25"/></svg>' +
                '</span></span><span>下载助手</span></button>'
            );
            base.mountWithRetry(() => {
                pageNum = this.detectPage();
                if (pageNum !== 'home') return false;
                let anchor = null;
                let btns = document.querySelectorAll('button.ant-btn');
                for (let i = 0; i < btns.length; i++) {
                    if ((btns[i].innerText || '').replace(/\s+/g, '') === '上传') { anchor = btns[i]; break; }
                }
                if (!anchor) return false;
                $(anchor).before($button);
                // 分类页容器无 gap，补充外边距
                let style = getComputedStyle(anchor.parentElement);
                let hasGap = style.display === 'flex' && parseFloat(style.gap) > 0;
                $button.css('margin-right', hasGap ? '0' : '16px');
                return true;
            }, () => this.detectPage() === 'home');
            this.addPageListener();
        },
        detectPage() {
            if (!location.hash) return 'home';
            if (/^#\/home\/(all|video|img|audio|doc|installer|search|recent)(\/|$)/.test(location.hash)) return 'home';
            return '';
        },
        async initFerryLink() {
            base.initDefaultConfig();
            base.addFerryLinkStyle();
            pageNum = this.detectPage();
            panInfo = LOCAL_CONFIG.guangya;
            Object.freeze && Object.freeze(panInfo);
            this.addButton();
            base.createTip();
            base.registerMenuCommand();
        }
    };
    let main = {
        init() {
            base.migrate();
            if (/(pan|yun).baidu.com/.test(location.host)) {
                baidu.initFerryLink();
            }
            if (/openapi.baidu.com\/oauth/.test(location.href)) {
                baidu.initAuthorize()
            }
            if (/www.(aliyundrive|alipan).com/.test(location.host)) {
                ali.initFerryLink();
            }
            if (/cloud.189.cn/.test(location.host)) {
                tianyi.initFerryLink();
            }
            if (/pan.xunlei.com/.test(location.host)) {
                xunlei.initFerryLink();
            }
            if (/pan.quark.cn/.test(location.host)) {
                quark.initFerryLink();
            }
            if (/(yun|caiyun).139.com/.test(location.host)) {
                yidong.initFerryLink();
            }
            if (/(^|\.)ctfile\.(com|net|cn)$|(^|\.)545c\.com$/.test(location.host)) {
                ctfile.initFerryLink();
            }
            if (/^www\.guangyapan\.com$/.test(location.host)) {
                guangya.initFerryLink();
            }
        }
    };
    // document-start 时 DOM 尚未就绪，待 DOMContentLoaded 后再初始化
    const startInit = () => main.init();
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', startInit, { once: true });
    } else {
        startInit();
    }
})();
