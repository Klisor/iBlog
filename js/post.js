(function () {
    var form = $('form');
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var user = load('curUser') || '游客';

        var article = {
            id: Date.now(),
            title: $('#title').value.trim(),
            content: $('#content').value.trim(),
            tags: $('#tags').value.trim().split(/\s+/),
            author: user,
            date: new Date().toLocaleString('zh-CN')
        };

        var articles = load('articles') || [];
        articles.unshift(article);
        save('articles', articles);

        alert('发布成功！');
        location.href = 'index.html';
    });
})();