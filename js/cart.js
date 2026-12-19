// ===== GIỎ HÀNG (dùng chung cho mọi trang) =====
// Cần nạp js/ds.js TRƯỚC file này.
let giohang = JSON.parse(localStorage.getItem('giohang_Storage')) || [];

function luuGio() {
    localStorage.setItem('giohang_Storage', JSON.stringify(giohang));
}

const tien = n => n.toLocaleString('vi-VN') + 'đ';
const giaBan = p => p.gia * (100 - (p.giam || 0)) / 100;
const emailDung = m => /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(m) && !m.includes('..');
const boChon = new Set(); // id các món đang bỏ chọn

// Thông báo tự ẩn, không cần bấm OK
function thongBao(noiDung) {
    let o = document.getElementById('toast');
    if (!o) {
        o = document.createElement('div');
        o.id = 'toast';
        o.setAttribute('role', 'status');
        document.body.appendChild(o);
    }
    o.textContent = noiDung;
    o.classList.add('hien');
    clearTimeout(o.hen);
    o.hen = setTimeout(() => o.classList.remove('hien'), 3500);
}

function addCart(id) {
    const goc = ds.find(x => x.id === id);
    if (!goc) return;
    const sp = giohang.find(x => x.id === id);
    if (sp) sp.sl++;
    else giohang.push({ id: id, sl: 1 });
    luuGio();
    thongBao('Đã thêm ' + goc.ten + ' vào giỏ hàng');
    viewCart();
}

// Lấy thông tin món theo id để giá luôn đúng với ds.js
const dongGio = () => giohang.map(x => ({ ...ds.find(p => p.id === x.id), sl: x.sl }));

function viewCart() {
    const tbody = document.getElementById('addCart');
    if (!tbody) return;
    let tong = 0;
    const kq = dongGio().map(p => {
        const chon = !boChon.has(p.id);
        if (chon) tong += giaBan(p) * p.sl;
        return `<tr>
            <td><input type="checkbox" aria-label="Chọn ${p.ten}" ${chon ? 'checked' : ''} onchange="chonSP(${p.id})"></td>
            <td>${p.ten}</td>
            <td><img src="image/${p.hinh}" alt="${p.ten}"></td>
            <td class="sl"><button onclick="doiSL(${p.id}, -1)">−</button> ${p.sl} <button onclick="doiSL(${p.id}, 1)">+</button></td>
            <td>${tien(giaBan(p))}</td>
            <td>${tien(giaBan(p) * p.sl)}</td>
            <td><button class="remove_button" onclick="xoaSP(${p.id})">Xóa</button></td>
        </tr>`;
    }).join('');
    tbody.innerHTML = kq || '<tr><td colspan="7">Giỏ hàng đang trống</td></tr>';
    document.getElementById('tongtien').innerText = tien(tong);
}

function chonSP(id) { boChon.has(id) ? boChon.delete(id) : boChon.add(id); viewCart(); }
function doiSL(id, n) {
    const sp = giohang.find(x => x.id === id);
    sp.sl = Math.max(1, sp.sl + n);
    luuGio(); viewCart();
}
function xoaSP(id) {
    giohang = giohang.filter(x => x.id !== id);
    luuGio(); viewCart();
}

const formDat = document.getElementById('formDat');
if (formDat) formDat.addEventListener('submit', e => {
    e.preventDefault();
    const v = id => document.getElementById(id).value.trim();
    const mua = dongGio().filter(p => !boChon.has(p.id));
    let loi = '';
    if (!mua.length) loi = 'Vui lòng chọn ít nhất một món trong giỏ.';
    else if (!v('dhTen')) loi = 'Vui lòng nhập họ và tên.';
    else if (!/^0\d{9}$/.test(v('dhSdt').replace(/\s/g, ''))) loi = 'Số điện thoại gồm 10 chữ số, bắt đầu bằng 0.';
    else if (!v('dhDiaChi')) loi = 'Vui lòng nhập địa chỉ giao hàng.';
    document.getElementById('dhLoi').textContent = loi;
    if (loi) return;
    const tong = mua.reduce((t, p) => t + giaBan(p) * p.sl, 0);
    thongBao('Đặt hàng thành công: ' + mua.map(p => p.sl + ' × ' + p.ten).join(', ') + '. Tổng ' + tien(tong) + '.');
    giohang = giohang.filter(x => boChon.has(x.id));
    luuGio(); viewCart(); formDat.reset();
});

viewCart();
