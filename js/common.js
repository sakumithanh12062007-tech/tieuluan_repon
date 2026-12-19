// ===== Dùng chung mọi trang: đánh dấu menu + đăng nhập / đăng ký =====
(function () {
    // 1. Trang hiện tại
    let trang = location.pathname.split('/').pop() || 'index.html';
    if (trang === 'detail.html') trang = 'sanpham.html';
    document.querySelectorAll('.menu > ul > li > a').forEach(a => {
        if (a.getAttribute('href') === trang) a.classList.add('dang-chon');
    });

    // 2. Khung đăng nhập
    const o = (id, nhan, kieu = 'text') => `<label>${nhan}<input id="${id}" type="${kieu}"></label>`;
    document.body.insertAdjacentHTML('beforeend', `
    <div id="login" hidden>
        <button type="button" id="btnClose" aria-label="Đóng">×</button>
        <form id="formLogin" class="gr" novalidate>
            <h1>Đăng nhập</h1>
            ${o('username', 'Tài khoản')}${o('password', 'Mật khẩu', 'password')}
            <button class="nut-chinh">Đăng nhập</button>
            <p>Chưa có tài khoản? <a href="#" id="showRegister">Đăng ký</a></p>
        </form>
        <form id="formRegister" class="gr" novalidate hidden>
            <h1>Đăng ký</h1>
            ${o('regUsername', 'Tài khoản')}${o('regEmail', 'Email', 'email')}${o('regPhone', 'Số điện thoại', 'tel')}
            ${o('regPassword', 'Mật khẩu', 'password')}${o('regConfirm', 'Nhập lại mật khẩu', 'password')}
            <button class="nut-chinh">Đăng ký</button>
            <p>Đã có tài khoản? <a href="#" id="showLogin">Đăng nhập</a></p>
        </form>
    </div>`);

    const $ = id => document.getElementById(id);
    const nut = $('menuLogin');
    const dsTK = () => JSON.parse(localStorage.getItem('taikhoan')) || [{ u: 'phong111', p: '12345' }];
    const veNut = () => {
        const u = localStorage.getItem('dangnhap');
        nut.textContent = u ? 'ĐĂNG XUẤT (' + u + ')' : 'ĐĂNG NHẬP';
    };
    const moForm = dk => { $('login').hidden = false; $('formLogin').hidden = dk; $('formRegister').hidden = !dk; };

    nut.onclick = e => {
        e.preventDefault();
        if (localStorage.getItem('dangnhap')) {
            localStorage.removeItem('dangnhap');
            veNut(); thongBao('Đã đăng xuất');
        } else moForm(false);
    };
    $('btnClose').onclick = () => $('login').hidden = true;
    $('showRegister').onclick = e => { e.preventDefault(); moForm(true); };
    $('showLogin').onclick = e => { e.preventDefault(); moForm(false); };

    $('formLogin').onsubmit = e => {
        e.preventDefault();
        const u = $('username').value.trim(), p = $('password').value;
        if (!dsTK().some(t => t.u === u && t.p === p)) return thongBao('Sai tài khoản hoặc mật khẩu');
        localStorage.setItem('dangnhap', u);
        $('login').hidden = true; e.target.reset();
        veNut(); thongBao('Đăng nhập thành công');
    };
    $('formRegister').onsubmit = e => {
        e.preventDefault();
        const v = id => $(id).value.trim();
        const u = v('regUsername'), p = $('regPassword').value, tk = dsTK();
        if (!u || !p) return thongBao('Vui lòng nhập tài khoản và mật khẩu');
        if (tk.some(t => t.u === u)) return thongBao('Tài khoản đã tồn tại');
        if (!emailDung(v('regEmail'))) return thongBao('Email chưa đúng định dạng');
        if (!/^0\d{9}$/.test(v('regPhone').replace(/\s/g, ''))) return thongBao('Số điện thoại gồm 10 chữ số, bắt đầu bằng 0');
        if (p !== $('regConfirm').value) return thongBao('Hai mật khẩu không khớp');
        localStorage.setItem('taikhoan', JSON.stringify([...tk, { u, p }])); // chỉ để demo
        e.target.reset(); moForm(false); $('username').value = u;
        thongBao('Đăng ký thành công, mời đăng nhập');
    };
    veNut();
})();
