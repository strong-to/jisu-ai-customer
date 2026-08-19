<!-- client/src/App.vue -->
<template>
  <div id="app">
    <nav class="global-nav">
      <span class="nav-brand">极速购 AI 客服</span>
      <div class="nav-links">
        <router-link to="/">基础对话</router-link>
        <router-link to="/agent">订单查询</router-link>
        <router-link to="/rag">知识库</router-link>
        <router-link to="/graph">智能中枢</router-link>
      </div>
    </nav>
    <router-view />
  </div>
</template>

<style>
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { height: 100%; }
body {
  font-family: -apple-system, 'PingFang SC', 'Helvetica Neue', sans-serif;
  background: #eef2f7;
  color: #1e293b;
}

.global-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 24px;
  height: 48px;
  background: #1e293b;
  position: sticky;
  top: 0;
  z-index: 100;
  flex-shrink: 0;
}
.nav-brand {
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  flex-shrink: 0;
  white-space: nowrap;
}
.nav-links {
  display: flex;
  gap: 4px;
  min-width: 0;
}
.nav-links a {
  color: #94a3b8;
  text-decoration: none;
  font-size: 13px;
  padding: 6px 12px;
  border-radius: 6px;
  transition: all .15s;
  white-space: nowrap;
  flex-shrink: 0;
}
.nav-links a:hover        { color: #fff; background: #334155; }
.nav-links a.router-link-active { color: #fff; background: #2563eb; }

#app {
  display: flex;
  flex-direction: column;
  height: 100vh;
  min-width: 0;
}
#app > div:not(.global-nav) {
  flex: 1;
  overflow: hidden;
  min-height: 0;
  width: 100%;
}

@media (max-width: 640px) {
  .global-nav {
    padding: 8px 12px;
    height: auto;
    min-height: 48px;
    flex-wrap: wrap;
    gap: 8px;
  }
  .nav-brand {
    font-size: 14px;
    width: 100%;
  }
  .nav-links {
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    padding-bottom: 2px;
  }
  .nav-links::-webkit-scrollbar { display: none; }
  .nav-links a {
    font-size: 12px;
    padding: 6px 10px;
  }
}
</style>
