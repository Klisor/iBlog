(function () {
    var form = $('form');
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var user = $('#user').value.trim();
        var pwd  = $('#pwd').value.trim();
        var pwd2 = $('#pwd2').value.trim();

        if (pwd.length < 6 || pwd.length > 20)
            return alert('密码必须为 6-20 位字符');

        if (!user) return alert('用户名不能为空');

        if (pwd !== pwd2) return alert('两次密码不一致');

        var users = load('users') || [];
        if (users.find(function (u) { return u.user === user; }))
            return alert('用户名已存在！');

        users.push({ user: user, pwd: pwd });
        save('users', users);
        alert('注册成功！即将跳转登录…');
        location.href = 'login.html';
    });
})();