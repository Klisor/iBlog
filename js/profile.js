document.addEventListener('DOMContentLoaded', function() {
    
    var curUser = load('curUser'); 

    if (!curUser) {
        alert('请先登录');
        window.location.href = 'login.html';
        return;
    }

    const userInfo = {
        username: curUser,
        avatar: 'assets/avatar.png',
        bio: '这位用户还没有填写简介',
        posts: (load('articles') || []).filter(a => a.author === curUser),
        comments: (load('comments') || []).filter(c => c.user === curUser)
    };
    $('#profileUserName').textContent = userInfo.username;
    $('#userAvatar').src = userInfo.avatar;
    $('#userBio').textContent = userInfo.bio;
    $('#userPosts').textContent = userInfo.posts.length;
    $('#userComments').textContent = userInfo.comments.length;

    const articleList = $('#articleList');
    if (userInfo.posts.length === 0) {
        articleList.innerHTML = '<li>暂无文章</li>';
    } else {
        articleList.innerHTML = userInfo.posts.map(a => `
            <li>
                <a href="detail.html?id=${a.id}" class="title">${a.title}</a>
                <time>${a.date}</time>
            </li>
        `).join('');
    }
});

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