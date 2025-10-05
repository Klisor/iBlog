(function () {
    function $(selector) {
        return document.querySelector(selector);
    }
    function load(key) {
        try {
            return JSON.parse(localStorage.getItem(key));
        } catch (e) {
            return null;
        }
    }

    var listBox   = $('#articleList');
    var pageBox   = $('#pagination');
    var searchInput = $('#searchInput');
    var searchBtn   = $('#searchBtn');

    var userArts  = load('articles') || [];

    var staticArts = [
        {
            id: 's1',
            title: '【精选】localStorage 不是万能的：容量、性能与误区一篇看懂',
            author: '系统',
            date: '2024-07-01',
            content: 'localStorage 给前端带来「免后端」快感，但 5MB 上限、同步阻塞、明文存储的坑你踩过吗？本文实测不同浏览器容量差异，给出「什么时候该用 indexDB / Cookie / SessionStorage」的决策树，附 3 个性能对比 Demo，看完别再滥用 localStorage 了！',
            tags: ['前端', 'localStorage', '性能']
        },
        {
            id: 's2',
            title: '【精选】纯前端博客接入后端：3 步迁移指南与代码模板',
            author: '系统',
            date: '2024-07-02',
            content: '从 localStorage 到 MySQL：① 设计 RESTful 接口 ② 用 fetch 替换 load/save ③ JWT 登录态管理。文中给出 Express + Node.js 完整示例，含注册、登录、分页、评论 4 个接口，复制即可跑。最后对比本地 vs 云端优缺点，助你决策。',
            tags: ['后端', '迁移', 'Express']
        },
        {
            id: 's3',
            title: '【精选】CSS 变量 +  prefers-color-scheme：零依赖实现暗黑模式',
            author: '系统',
            date: '2024-07-03',
            content: '不用任何库，只用 CSS 变量和媒体查询实现「跟随系统 + 手动切换」双功能暗黑模式。文中给出 2 套配色变量、切换按钮组件、localStorage 记忆逻辑，还有减少闪烁的技巧。最后附 5 分钟接入教程，复制代码即可用。',
            tags: ['CSS', '暗黑模式', '变量']
        },
        {
            id: 's4',
            title: '【精选】博客性能优化 5 技巧：从加载到交互全面提速',
            author: '系统',
            date: '2024-07-04',
            content: '首屏秒开、交互丝滑：① 压缩资源 ② 图片懒加载 + WebP ③ 代码分割 + 按需加载 ④ 减少重绘回流 ⑤ 本地缓存策略。每点都给出「为什么 + 怎么做 + 工具推荐」，附 lighthouse 分数对比截图，按步骤执行可让博客加载时间减半。',
            tags: ['性能', '优化', 'Lighthouse']
        }
    ];

    var allArts = staticArts.concat(userArts);

    var perPage   = 4;
    var curPage   = 1;
    var filteredArts = allArts.slice();

    function renderPage(page) {
        var start = (page - 1) * perPage;
        var pageArts = filteredArts.slice(start, start + perPage);

        if (!pageArts.length) {
            listBox.innerHTML = `<p style="text-align:center;color:#888;">没有找到相关文章</p>`;
            pageBox.innerHTML = "";
            return;
        }

        listBox.innerHTML = pageArts.map(function (art) {
            return `
            <article class="article-item">
                <div class="article-header">
                    <h2><a href="detail.html?id=${art.id}">${art.title}</a></h2> <!-- 这里修改为传递id -->
                    <div class="article-meta">
                        <span class="author"><a href="profile.html">${art.author}</a></span>
                        <time>${art.date}</time>
                        <span class="views">阅读(0)</span>
                        <span class="comments">评论(0)</span>
                    </div>
                </div>
                <div class="article-content">
                    <p>${art.content.slice(0, 150)}…</p>
                </div>
                <div class="article-tags">
                    ${art.tags.map(t => `<a href="#" class="tag">${t}</a>`).join('')}
                </div>
            </article>`;
        }).join('');        

        renderPagination(page);
    }

//
    function renderPagination(current) {
        var totalPage = Math.ceil(filteredArts.length / perPage);
        if (totalPage <= 1) {
            pageBox.innerHTML = "";
            return;
        }

        var html = '';

        if (current > 1) {
            html += `<a href="#" data-page="${current - 1}">上一页</a>`;
        } else {
            html += `<span class="disabled">上一页</span>`;
        }

        for (var i = 1; i <= totalPage; i++) {
            if (i === current) {
                html += `<a href="#" class="active" data-page="${i}">${i}</a>`;
            } else {
                html += `<a href="#" data-page="${i}">${i}</a>`;
            }
        }

        if (current < totalPage) {
            html += `<a href="#" data-page="${current + 1}">下一页</a>`;
        } else {
            html += `<span class="disabled">下一页</span>`;
        }
        pageBox.innerHTML = html;
    }

    // 搜索功能 
    function doSearch() {
        var keyword = searchInput.value.trim().toLowerCase();
        if (!keyword) {
            filteredArts = allArts.slice();
        } else {
            filteredArts = allArts.filter(function (art) {
                return (
                    art.title.toLowerCase().includes(keyword) ||
                    art.content.toLowerCase().includes(keyword) ||
                    art.tags.some(t => t.toLowerCase().includes(keyword))
                );
            });
        }
        curPage = 1;
        renderPage(curPage);
    }

    if (searchBtn) {
        searchBtn.addEventListener('click', doSearch);
    }
    if (searchInput) {
        searchInput.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') doSearch();
        });
    }

    // 分页点击事件
    pageBox.addEventListener('click', function (e) {
        if (e.target.tagName !== 'A') return;
        e.preventDefault();
        var page = parseInt(e.target.dataset.page, 10);
        curPage = page;
        renderPage(curPage);
    });

    renderPage(1);

})();

var userBar   = $('#userBar');
var loginBtn  = $('.btn-login');
var regBtn    = $('.btn-register');
var userInfo  = $('#userInfo');
var userName  = $('#userName');
var logoutBtn = $('#logoutBtn');

userInfo.style.display = 'none';

var curUser = load('curUser');
if (curUser) {
    /* 已登录 */
    loginBtn.style.display  = 'none';
    regBtn.style.display    = 'none';
    userInfo.style.display  = 'inline-flex'; 
    userName.textContent    = '[用户] ' + curUser;

       // 点击用户名跳转个人主页
       userName.addEventListener('click', function () {
        window.location.href = `profile.html?user=${encodeURIComponent(curUser)}`;
    });
} else {
    /* 未登录 */
    loginBtn.style.display  = 'inline-block';
    regBtn.style.display    = 'inline-block';
    userInfo.style.display  = 'none';
}

/* 退出登录 */
logoutBtn.addEventListener('click', function () {
    localStorage.removeItem('curUser');
    location.reload(); 
});