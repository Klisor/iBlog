(function () {
    var form = $('form');
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var user = $('#user').value.trim();
        var pwd  = $('#pwd').value.trim();

        var users = load('users') || [];
        var exist = users.find(function (u) {
            return u.user === user && u.pwd === pwd;
        });

        if (!exist) return alert('账号不存在或密码错误！');

        save('curUser', user);
        alert('登录成功！');
        location.href = 'index.html';
    });
})();