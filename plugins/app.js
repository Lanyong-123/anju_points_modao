const state = {
  tabs: [],
  activeUrl: ""
};

const menuTree = document.getElementById("menuTree");
const workTabs = document.getElementById("workTabs");
const frame = document.getElementById("pageFrame");
const pageTitle = document.getElementById("pageTitle");
const BUILD_VERSION = "20261209-2";

function versionedUrl(url) {
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}v=${BUILD_VERSION}`;
}

const DEFAULT_MENU = [
  {
    title: "会员中心",
    children: [
      { title: "会员信息管理", url: "files/member-info.html" },
      { title: "会员实名审核", url: "files/member-audit.html" },
      { title: "会员等级管理", url: "files/member-level.html" },
      { title: "会员注销管理", url: "files/member-cancel.html" },
      { title: "会员变更日志管理", url: "files/member-change-log.html" }
    ]
  },
  {
    title: "积分中心",
    children: [
      { title: "积分账户管理", url: "files/points-account.html" },
      { title: "积分账户审核管理", url: "files/points-account-audit.html" },
      { title: "积分明细查询", url: "files/points-detail.html" },
      { title: "积分互换查询", url: "files/points-exchange-query.html" }
    ]
  },
  {
    title: "权益中心",
    children: [
      { title: "权益管理", url: "files/benefits-manage.html" },
      { title: "商品管理", url: "files/product-manage.html" },
      { title: "优惠券管理", url: "files/coupon-manage.html" },
      { title: "优惠券核销管理", url: "files/coupon-writeoff.html" }
    ]
  },
  {
    title: "清结算管理",
    children: [
      { title: "积分日清报表", url: "files/settlement-points-daily-report.html" },
      { title: "过期积分统计报表", url: "files/settlement-points-expire-report.html" },
      { title: "积分兑分月结报表", url: "files/settlement-points-monthly-report.html" },
      { title: "优惠券结算报表", url: "files/settlement-coupon-report.html" }
    ]
  },
  {
    title: "风控管理",
    children: [
      { title: "发分主体风控", url: "files/risk-issuer.html" },
      { title: "风控预警中心", url: "files/risk-warning-center.html" },
      { title: "风控预警报表", url: "files/risk-warning-report.html" },
      { title: "风控规则管理", url: "files/risk-rule.html" }
    ]
  },
  {
    title: "营销管理",
    children: [
      { title: "营销管理", url: "files/marketing-manage.html" }
    ]
  },
  {
    title: "会员报表",
    children: [
      { title: "会员新增/注销报表", url: "files/member-report-growth.html" },
      { title: "会员增长分析报表", url: "files/member-report-analysis.html" },
      { title: "积分发分统计报表", url: "files/points-issue-stat-report.html" },
      { title: "积分兑存报表", url: "files/points-balance-flow-report.html" },
      { title: "积分本场兑分报表", url: "files/points-local-exchange-report.html" },
      { title: "优惠券发放报表", url: "files/coupon-issue-report.html" },
      { title: "优惠券效果分析报表", url: "files/coupon-effect-report.html" }
    ]
  },
  {
    title: "客户数据管理",
    children: [
      { title: "客户标签管理", url: "files/cdp-tags.html" },
      { title: "标签使用报表", url: "files/cdp-tag-usage-report.html" },
      { title: "用户分群管理", url: "files/cdp-profile.html" },
      { title: "客户画像", url: "files/cdp-customer-insight.html" },
      { title: "数据API管理", url: "files/cdp-api-management.html" },
      { title: "开发者中心", url: "files/cdp-developer-center.html" },
      { title: "客户行为分析", url: "files/cdp-behavior.html" },
      { title: "客户满意度管理", url: "files/cdp-satisfaction.html" }
    ]
  },
  {
    title: "系统管理",
    children: [
      { title: "用户管理", url: "files/system-user.html" },
      { title: "角色管理", url: "files/system-role.html" },
      { title: "操作日志", url: "files/system-log.html" },
      { title: "参数配置", url: "files/system-parameter.html" },
      { title: "数据字典", url: "files/system-dictionary.html" },
      { title: "流程配置管理", url: "files/system-process-config.html" },
      { title: "离线导出任务", url: "files/system-offline-export.html" },
      { title: "脱敏管理", url: "files/system-desensitize.html" }
    ]
  },
  {
    title: "C端-小程序端",
    children: [
      { title: "手机授权登录", url: "files/mini-login.html" },
      { title: "会员中心", url: "files/mini-member.html" },
      { title: "积分中心", url: "files/mini-points.html" },
      { title: "权益中心", url: "files/mini-benefits.html" },
      { title: "优惠券管理", url: "files/mini-coupons.html" },
      { title: "通知中心", url: "files/mini-notifications.html" }
    ]
  }
];

function keyOf(item) {
  return item.url;
}

function renderTabs() {
  workTabs.innerHTML = state.tabs.map(tab => `
    <button class="work-tab ${tab.url === state.activeUrl ? "active" : ""}" data-tab="${tab.url}" type="button">
      <span>${tab.title}</span>
      ${tab.locked ? "" : `<span class="close" data-close="${tab.url}">×</span>`}
    </button>
  `).join("");
}

function setActiveMenu(url) {
  document.querySelectorAll(".menu-child").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.url === url);
  });
}

function openTab(item) {
  const url = keyOf(item);
  if (!state.tabs.some(tab => tab.url === url)) {
    state.tabs.push({ title: item.title, url, locked: false });
  }
  state.activeUrl = url;
  frame.src = versionedUrl(url);
  pageTitle.textContent = item.title;
  setActiveMenu(url);
  renderTabs();
}

window.openTab = openTab;

function closeTab(url) {
  const index = state.tabs.findIndex(tab => tab.url === url);
  if (index < 0 || state.tabs[index].locked) return;
  state.tabs.splice(index, 1);
  if (state.activeUrl === url) {
    const next = state.tabs[index] || state.tabs[index - 1] || state.tabs[0];
    if (next) {
      state.activeUrl = next.url;
      frame.src = versionedUrl(next.url);
      pageTitle.textContent = next.title;
      setActiveMenu(next.url);
    }
  }
  renderTabs();
}

function normalizeMenu(data) {
  return [...data]
    .map(section => ({
      ...section,
      title: section.title.replace(/^后台端-/, "")
    }))
    .sort((left, right) => {
      const leftMini = left.title.startsWith("C端-");
      const rightMini = right.title.startsWith("C端-");
      if (leftMini === rightMini) return 0;
      return leftMini ? 1 : -1;
    });
}

function renderMenu(data) {
  const normalizedData = normalizeMenu(data);
  menuTree.innerHTML = normalizedData.map(section => `
    <div class="menu-section">
      <button class="menu-parent" type="button">
        <span class="left"><span class="menu-parent-icon" aria-hidden="true"><span></span></span><span>${section.title}</span></span>
        <span class="arrow">⌃</span>
      </button>
      <div class="submenu">
        ${section.children.map(child => `
          <button class="menu-child" type="button" data-title="${child.title}" data-url="${child.url}">
            ${child.title}
          </button>
        `).join("")}
      </div>
    </div>
  `).join("");

  document.querySelectorAll(".menu-parent").forEach(btn => {
    btn.addEventListener("click", () => {
      const section = btn.closest(".menu-section");
      section.classList.toggle("collapsed");
      btn.querySelector(".arrow").textContent = section.classList.contains("collapsed") ? "⌄" : "⌃";
    });
  });

  document.querySelectorAll(".menu-child").forEach(btn => {
    btn.addEventListener("click", () => openTab({ title: btn.dataset.title, url: btn.dataset.url }));
  });
}

workTabs.addEventListener("click", event => {
  const close = event.target.closest("[data-close]");
  if (close) {
    event.stopPropagation();
    closeTab(close.dataset.close);
    return;
  }
  const tab = event.target.closest("[data-tab]");
  if (!tab) return;
  const item = state.tabs.find(entry => entry.url === tab.dataset.tab);
  if (item) openTab(item);
});

function boot(data) {
  const normalizedData = normalizeMenu(data);
  renderMenu(normalizedData);
  const first = normalizedData.flatMap(section => section.children).find(child => child.url === "files/member-audit.html") || normalizedData[0].children[0];
  state.tabs = [{ title: first.title, url: first.url, locked: true }];
  openTab(first);
}

fetch(`data/menu.json?v=${BUILD_VERSION}`)
  .then(response => {
    if (!response.ok) throw new Error("menu json unavailable");
    return response.json();
  })
  .then(boot)
  .catch(() => boot(DEFAULT_MENU));
