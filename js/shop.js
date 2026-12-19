// ===== HÀM DÙNG CHUNG: hiển thị thẻ sản phẩm + chuyển sang trang chi tiết =====
// Cần nạp js/ds.js và js/cart.js TRƯỚC file này.

function detail(id) {
    window.location.href = 'detail.html?id=' + id;
}

function tenLoai(loai) {
    const ten = {
        BurgerBo: 'Burger Bò',
        BurgerGa: 'Burger Gà',
        BurgerHS: 'Burger Hải Sản',
        BurgerChay: 'Burger Healthy'
    };
    return ten[loai] || loai;
}

// Trả về HTML của 1 thẻ sản phẩm
function renderCard(p) {
    const mota = p.mota.replace(/^[•\s]+/, '');   // bỏ khoảng trắng / dấu • ở đầu mô tả
    return `
    <div class="col3 m3 sp-card">
        ${p.giam ? `<span class="nhan-giam">-${p.giam}%</span>` : ''}
        <img src="image/${p.hinh}" alt="${p.ten}" onclick="detail(${p.id})">
        <h3 onclick="detail(${p.id})">${p.ten}</h3>
        <p class="sp-gia">${p.giam ? `<del>${tien(p.gia)}</del> ` : ''}${tien(giaBan(p))}</p>
        <p class="sp-mota">${mota}</p>
        <div class="sp-nut">
            <button class="btn-ct" onclick="detail(${p.id})">Chi tiết</button>
            <button onclick="addCart(${p.id})">Thêm vào giỏ</button>
        </div>
    </div>`;
}