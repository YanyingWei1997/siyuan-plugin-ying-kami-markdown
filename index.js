"use strict";

const { Plugin, Dialog, showMessage } = require("siyuan");

const ROOT_CLASS = "ying-kami-markdown-enabled";
const STORAGE_FILE = "style-prefs.json";
const LS_KEY = "ying-kami-md-prefs";
const SYNC_EVENT = "ying-kami-md-prefs-change";

const LAYOUTS = [
  { key: "lapis", name: "Typora Lapis 青金石", desc: "4.5k★ · 胶囊 H2 + 浅冰蓝代码框 + 学术格线表" },
  { key: "phycat", name: "Typora Phycat 猫薄荷", desc: "2k★ · 柔底划线 H2 + 深青 macOS 代码窗" },
  { key: "orangeheart", name: "Typora OrangeHeart 暖橘志", desc: "底线页签 H2 + 强调加粗 + 暖炭黑代码窗" },
  { key: "vue", name: "Typora Vue 清翠文档", desc: "2.5k★ · 左竖线 H2 + 左彩条浅色代码框" },
  { key: "pie", name: "Typora Pie 派·书刊", desc: "短横标题徽标 + 左竖线 H2 + 哑光黑代码窗" },
  { key: "github", name: "Typora GitHub 官方", desc: "原生 GitHub 极简底线标题 + 浅灰代码框" },
  { key: "bear", name: "Typora Bear 熊掌笔记", desc: "轻盈 # 标记标题 + 暖纸内嵌代码框" },
  { key: "drake", name: "Typora Drake 极客黑框", desc: "3k★ · 粗竖线 H2 + JetBrains 暗黑 macOS 代码窗" },
  { key: "academic", name: "Typora Academic / LaTeX", desc: "居中论文标题 + 三线学术表 + LaTeX 代码框" },
  { key: "newsprint", name: "Typora Newsprint 报刊", desc: "双线书刊标题 + 复古羊皮纸代码框" },
  { key: "vlook", name: "Typora VLOOK 出版级", desc: "顶部彩条标题卡 + 实底表头 + 石墨代码窗" },
  { key: "claude", name: "Claude 极简无装饰", desc: "纯净留白排布 + Anthropic 浅石代码卡片" },
];

const PALETTES = [
  { key: "typora-lapis", name: "Typora 青金石蓝", paper: "#ffffff", accent: "#4870ac", desc: "Typora Lapis 原版素白 + 青金石蓝" },
  { key: "claude-desktop", name: "Claude Desktop", paper: "#ffffff", accent: "#c96442", desc: "纯白纸面 + 浅石外壳 + Anthropic 赤陶" },
  { key: "claude-oat", name: "Claude 燕麦暖纸", paper: "#faf9f5", accent: "#c96442", desc: "Claude 原生极淡燕麦纸 + 赤陶点缀" },
  { key: "flexoki-pine", name: "松青素白", paper: "#ffffff", accent: "#2f5d50", desc: "Flexoki 极简素白 + 松青点缀" },
  { key: "indigo-404", name: "404 书斋青黛", paper: "#ffffff", accent: "#065279", desc: "纯白书刊纸 + 404 深靛蓝" },
  { key: "apple-notes", name: "Apple 极简琥珀", paper: "#ffffff", accent: "#c98a1a", desc: "Apple Notes 浅灰 + 琥珀金" },
  { key: "notion-classic", name: "Notion 经典石墨", paper: "#ffffff", accent: "#37352f", desc: "Notion 极简中性灰 + 石墨黑" },
  { key: "linear-violet", name: "Linear 极简暮紫", paper: "#ffffff", accent: "#5e6ad2", desc: "现代软件风纯白 + Linear 暮紫" },
  { key: "feishu-blue", name: "飞书云文档", paper: "#ffffff", accent: "#3370ff", desc: "纯白画布 + 飞书蓝 #3370FF" },
  { key: "kyoto-moss", name: "京都雾绿", paper: "#ffffff", accent: "#38664e", desc: "Tsundoku 素白 + 植物苔绿" },
  { key: "rose-editorial", name: "玫瑰书笺", paper: "#ffffff", accent: "#a34e63", desc: "纯白纸面 + 莫兰迪干玫瑰" },
  { key: "warm-press", name: "精装栗褐", paper: "#ffffff", accent: "#8c5832", desc: "纯白书页 + 精装栗木棕" },
  { key: "swiss-slate", name: "瑞士顶刊", paper: "#ffffff", accent: "#2b4c7e", desc: "学术极简纯白 + 普鲁士蓝" },
];

const FONTS = [
  { key: "claude-serif", name: "Claude 典雅书刊衬线（默认）", desc: "Charter + 思源宋体 CN 精排正文" },
  { key: "claude-sans", name: "Claude 清雅无衬线", desc: "Inter + 苹方现代极简" },
  { key: "dongguan-pingfang", name: "东观标题 + 苹方正文", desc: "上图东观体大标题 + 苹方正文" },
  { key: "noto-serif", name: "思源宋体全书刊", desc: "全篇思源宋体 CN 精装书质感" },
  { key: "dongguan-zhongsong", name: "东观标宋 + 华文中宋", desc: "中文核心期刊华文中宋正文" },
  { key: "wenkai-screen", name: "东观体 + 霞鹜文楷屏幕版", desc: "霞鹜文楷 GB 屏幕加粗版" },
  { key: "kuiben-noto", name: "演示魁本楷 + 思源黑体", desc: "魁本楷书法标题 + 思源黑体正文" },
  { key: "feishu-sans", name: "飞书现代无衬线", desc: "飞书云文档同款无衬线" },
];

const DEFAULT_PREFS = {
  layout: "lapis",
  palette: "claude-desktop",
  font: "claude-serif",
};

class YingKamiMarkdownPlugin extends Plugin {
  onload() {
    this.prefs = { ...DEFAULT_PREFS };
    document.documentElement.classList.add(ROOT_CLASS);
    this.applyLocalCachedPrefs();

    this.addIcons(
      `<symbol id="iconYingKamiMd" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 1 0 10 10c0-.9-.7-1.6-1.6-1.6h-2.1a2.3 2.3 0 0 1-2.3-2.3c0-.5.2-1 .5-1.4.4-.5.5-1.1.3-1.7A9.9 9.9 0 0 0 12 2Zm-5 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm3-4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z"/></symbol>`
    );

    this.addTopBar({
      icon: "iconYingKamiMd",
      title: "Typora Markdown 主题、配色与字体 (⌥⌘M)",
      position: "right",
      callback: () => this.openStyleDialog(),
    });

    this.addCommand({
      langKey: "yingKamiMdStyle",
      langText: "切换 Typora Markdown 主题、配色与字体",
      hotkey: "⌥⌘M",
      callback: () => this.openStyleDialog(),
    });

    this._onExternalSync = (e) => {
      const next = e?.detail;
      if (!next || typeof next !== "object") return;
      this.updatePrefs(next, { fromExternal: true });
    };
    window.addEventListener(SYNC_EVENT, this._onExternalSync);

    this.loadSavedPrefs();
  }

  onunload() {
    if (this._onExternalSync) {
      window.removeEventListener(SYNC_EVENT, this._onExternalSync);
    }
    const root = document.documentElement;
    root.classList.remove(ROOT_CLASS);
    root.removeAttribute("data-kami-layout");
    root.removeAttribute("data-kami-palette");
    root.removeAttribute("data-kami-font");
    root.removeAttribute("data-kami-code");
  }

  openSetting() {
    this.openStyleDialog();
  }

  applyLocalCachedPrefs() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        this.prefs = { ...DEFAULT_PREFS, ...parsed };
      }
    } catch {
      // ignore
    }
    this.applyDomAttrs();
  }

  async loadSavedPrefs() {
    try {
      const saved = await this.loadData(STORAGE_FILE);
      if (saved && typeof saved === "object") {
        this.prefs = { ...DEFAULT_PREFS, ...saved };
        this.applyDomAttrs();
        try { localStorage.setItem(LS_KEY, JSON.stringify(this.prefs)); } catch {}
      }
    } catch {
      // ignore
    }
  }

  applyDomAttrs() {
    const root = document.documentElement;
    root.setAttribute("data-kami-layout", this.prefs.layout || DEFAULT_PREFS.layout);
    root.setAttribute("data-kami-palette", this.prefs.palette || DEFAULT_PREFS.palette);
    root.setAttribute("data-kami-font", this.prefs.font || DEFAULT_PREFS.font);
    root.removeAttribute("data-kami-code");
  }

  updatePrefs(patch = {}, { fromExternal = false } = {}) {
    this.prefs = { ...this.prefs, ...patch };
    this.applyDomAttrs();
    try { localStorage.setItem(LS_KEY, JSON.stringify(this.prefs)); } catch {}
    this.saveData(STORAGE_FILE, this.prefs).catch(() => {});
    if (!fromExternal) {
      window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { ...this.prefs, _origin: "md-plugin" } }));
    }
  }

  openStyleDialog() {
    const dlg = new Dialog({
      title: "Typora Markdown 主题、配色与字体（12 套 Typora 主题 · 代码框自动跟随）",
      content: `<div class="ykmd-panel" id="ykmd-panel-root" style="max-height:78vh;overflow-y:auto;"></div>`,
      width: "740px",
    });

    const host = dlg.element.querySelector("#ykmd-panel-root");
    const render = () => {
      if (!host) return;
      host.innerHTML = `
        <div>
          <p class="ykmd-sec-title">1. Typora 经典 Markdown 主题（12 套完整版式 · 标题/引用/表格/代码框一体跟随）</p>
          <div class="ykmd-grid" style="grid-template-columns:repeat(3,minmax(0,1fr));" data-group="layout">
            ${LAYOUTS.map((l) => `
              <button type="button" class="ykmd-opt ${this.prefs.layout === l.key ? "is-active" : ""}" data-key="${l.key}">
                <span class="ykmd-opt-meta"><strong>${l.name}</strong><small>${l.desc}</small></span>
              </button>
            `).join("")}
          </div>
        </div>
        <div>
          <p class="ykmd-sec-title">2. 全局主题配色方案（13 套经典配色 · 同步工作台与正文）</p>
          <div class="ykmd-grid" style="grid-template-columns:repeat(3,minmax(0,1fr));" data-group="palette">
            ${PALETTES.map((p) => `
              <button type="button" class="ykmd-opt ${this.prefs.palette === p.key ? "is-active" : ""}" data-key="${p.key}">
                <span class="ykmd-swatch" style="background:linear-gradient(135deg, ${p.paper} 48%, ${p.accent} 48%);"></span>
                <span class="ykmd-opt-meta"><strong>${p.name}</strong><small>${p.desc}</small></span>
              </button>
            `).join("")}
          </div>
        </div>
        <div>
          <p class="ykmd-sec-title">3. 中英混排阅读字体（8 套本机 + 开源书刊字库）</p>
          <div class="ykmd-grid" data-group="font">
            ${FONTS.map((f) => `
              <button type="button" class="ykmd-opt ${this.prefs.font === f.key ? "is-active" : ""}" data-key="${f.key}">
                <span class="ykmd-opt-meta"><strong>${f.name}</strong><small>${f.desc}</small></span>
              </button>
            `).join("")}
          </div>
        </div>
        <p class="ykmd-tip">点击即实时生效，代码框风格已自动跟随上方所选 Typora 主题，无需单独设置。任意文档按 ⌥⌘M 随时呼出。</p>
      `;

      host.querySelectorAll(".ykmd-grid").forEach((grid) => {
        const group = grid.dataset.group;
        grid.querySelectorAll(".ykmd-opt").forEach((btn) => {
          btn.addEventListener("click", () => {
            this.updatePrefs({ [group]: btn.dataset.key });
            render();
            if (typeof showMessage === "function") {
              showMessage("已切换 Markdown 排版样式 ✓", 1500);
            }
          });
        });
      });
    };

    render();
  }
}

module.exports = YingKamiMarkdownPlugin;
