(function () {
    // 静态文章数据
    const staticArticles = {
        "s1": {
            id: "s1",
            title: "【精选】localStorage 不是万能的：容量、性能与误区一篇看懂",
            author: "系统",
            date: "2024-07-01",
            content: "localStorage 给前端带来「免后端」快感，但 5MB 上限、同步阻塞、明文存储的坑你踩过吗？本文实测不同浏览器容量差异，给出「什么时候该用 indexDB / Cookie / SessionStorage」的决策树，附 3 个性能对比 Demo，看完别再滥用 localStorage 了！",
            tags: ["前端", "localStorage", "性能"]
        },
        "s2": {
            id: "s2",
            title: "【精选】纯前端博客接入后端：3 步迁移指南与代码模板",
            author: "系统",
            date: "2024-07-02",
            content: "从 localStorage 到 MySQL：① 设计 RESTful 接口 ② 用 fetch 替换 load/save ③ JWT 登录态管理。文中给出 Express + Node.js 完整示例，含注册、登录、分页、评论 4 个接口，复制即可跑。最后对比本地 vs 云端优缺点，助你决策。",
            tags: ["后端", "迁移", "Express"]
        },
        "s3": {
            id: "s3",
            title: "【精选】CSS 变量 + prefers-color-scheme：零依赖实现暗黑模式",
            author: "系统",
            date: "2024-07-03",
            content: "不用任何库，只用 CSS 变量和媒体查询实现「跟随系统 + 手动切换」双功能暗黑模式。文中给出 2 套配色变量、切换按钮组件、localStorage 记忆逻辑，还有减少闪烁的技巧。最后附 5 分钟接入教程，复制代码即可用。",
            tags: ["CSS", "暗黑模式", "变量"]
        },
        "s4": {
            id: "s4",
            title: "【精选】博客性能优化 5 技巧：从加载到交互全面提速",
            author: "系统",
            date: "2024-07-04",
            content: "首屏秒开、交互丝滑：① 压缩资源 ② 图片懒加载 + WebP ③ 代码分割 + 按需加载 ④ 减少重绘回流 ⑤ 本地缓存策略。每点都给出「为什么 + 怎么做 + 工具推荐」，附 lighthouse 分数对比截图，按步骤执行可让博客加载时间减半。",
            tags: ["性能", "优化", "Lighthouse"]
        }
    };

    // 页面加载时获取文章id并渲染
    document.addEventListener('DOMContentLoaded', function () {
        const params = new URLSearchParams(window.location.search);
        const articleId = params.get("id");  // 从URL中获取id参数

        if (!articleId) {
            document.querySelector('#detailArticle').innerHTML = '<p class="error">文章不存在</p>';
            return;
        }

        // 先从localStorage查找
        const userArticles = load('articles') || [];
        let article = userArticles.find(a => a.id == articleId);

        // 如果localStorage中没有，再从静态文章中查找
        if (!article && staticArticles[articleId]) {
            article = staticArticles[articleId];
        }

        if (!article) {
            document.querySelector('#detailArticle').innerHTML = '<p class="error">文章不存在或已被删除</p>';
            return;
        }

        // 渲染文章内容
        document.querySelector('#detailArticle').innerHTML = `
            <header class="detail-header">
                <h1 class="detail-title">${article.title}</h1>
                <div class="detail-meta">
                    <span class="author">${article.author}</span>
                    <time>${article.date}</time>
                </div>
            </header>
            <div class="detail-content">${article.content}</div>
            <div class="detail-tags">
                ${article.tags.map(t => `<a href="#" class="tag">${t}</a>`).join('')}
            </div>
        `;

        // ===== 渲染侧边栏作者信息 =====
        const author = article.author;
        const authorNameEl = document.getElementById('authorName');
        const authorBioEl  = document.getElementById('authorBio');
        const authorArticlesEl = document.getElementById('authorArticles');
        const authorCommentsEl = document.getElementById('authorComments');
        const followBtn = document.getElementById('followBtn');

        authorNameEl.textContent = author;

        if (author === '系统') {
            authorBioEl.textContent = '官方示例账号';
            authorArticlesEl.textContent = 4; 
            authorCommentsEl.textContent = 12;
            followBtn.style.display = 'none';
        } else {
            authorBioEl.textContent = '普通用户';
            // 文章数
            const articlesByUser = userArticles.filter(a => a.author === author);
            authorArticlesEl.textContent = articlesByUser.length;

            // 评论数统计
            let totalComments = 0;
            articlesByUser.forEach(a => {
                const key = 'comments-' + a.id;
                const comments = load(key) || [];
                totalComments += comments.length;
            });
            authorCommentsEl.textContent = totalComments;

            followBtn.style.display = 'inline-block';
        }

    });

    // 工具函数：从 localStorage 加载数据
    function load(key) {
        try {
            return JSON.parse(localStorage.getItem(key));
        } catch (e) {
            return null;
        }
    }

})();

/* ===== 登录状态 + 退出按钮 ===== */
var userBar   = $('#userBar');
var loginBtn  = $('.btn-login');
var regBtn    = $('.btn-register');
var userInfo  = $('#userInfo');
var userName  = $('#userName');
var logoutBtn = $('#logoutBtn');

/* 一开始就隐藏登录区，避免闪烁 */
userInfo.style.display = 'none';

var curUser = load('curUser');
if (curUser) {
    /* 已登录：显示 [用户] + 退出按钮 */
    loginBtn.style.display  = 'none';
    regBtn.style.display    = 'none';
    userInfo.style.display  = 'inline-flex'; // 同排容器
    userName.textContent    = '[用户] ' + curUser;

     // 点击用户名跳转个人主页
     userName.addEventListener('click', function () {
        window.location.href = `profile.html?user=${encodeURIComponent(curUser)}`;
    });
} else {
    /* 未登录：显示登录/注册按钮 */
    loginBtn.style.display  = 'inline-block';
    regBtn.style.display    = 'inline-block';
    userInfo.style.display  = 'none';
}

/* 退出登录按钮事件 */
logoutBtn.addEventListener('click', function () {
    localStorage.removeItem('curUser');
    location.reload();   // 刷新恢复登录/注册按钮
});
