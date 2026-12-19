let ds = [
    { id: 1, ten: 'Classic Burger', gia: 45000, hinh: 'cb.jpg', mota: 'Burger bò nướng kết hợp phô mai cheddar tan chảy, dưa chuột muối, hành tây và sốt ketchup truyền thống.', loai: 'BurgerBo', giam: 10 },
    { id: 2, ten: 'DouBle Smash Burger', gia: 55000, hinh: 'dsb.jpg', mota: 'Hai lớp bò áp chảo đập dập viền xém giòn, xen kẽ hai lớp phô mai cheddar, xà lách và sốt burger đặc trưng.', loai: 'BurgerBo', giam: 15 },
    { id: 3, ten: 'Bacon BBQ Buger', gia: 45000, hinh: 'bbb.jpg', mota: 'Thịt bò úc nướng, thịt xông khói giòn rụm, hành tây chiên vòng và sốt BBQ đậm đà, ngọt khói.', loai: 'BurgerBo' },
    { id: 4, ten: 'Mushroom Swiss Burger', gia: 40000, hinh: 'msb.jpg', mota: 'Thịt bò mọng nước kết hợp nấm xào bơ tỏi thơm lừng và phô mai Thụy Sĩ kéo sợi tan chảy.', loai: 'BurgerBo' },
    { id: 17, ten: 'Blue Cheese Bacon Burger', gia: 51000, hinh: 'blue-cheese-bacon.jpg', mota: 'Thịt bò nướng lửa hồng kết hợp phô mai xanh béo mặn đặc trưng, thịt xông khói giòn và hành tây caramel.', loai: 'BurgerBo' },
    { id: 18, ten: 'Jalapeno Pepper Jack Burger', gia: 53000, hinh: 'jalapeno-pepper-jack.jpg', mota: 'Burger bò đậm vị kết hợp ớt xanh Jalapeno ngâm chua cay nồng, phô mai Pepper Jack và sốt ớt chipotle.', loai: 'BurgerBo' },
    { id: 19, ten: 'Truffle Mayo Beef Burger', gia: 56000, hinh: 'truffle-mayo-beef.jpg', mota: 'Thịt bò thượng hạng áp chảo ăn kèm sốt mayonnaise nấm Truffle đen thơm lừng, phô mai Thụy Sĩ và rau arugula.', loai: 'BurgerBo' },
    { id: 20, ten: 'Egg & Bacon Breakfast Burger', gia: 59000, hinh: 'egg-bacon-breakfast.jpg', mota: 'Sự kết hợp hoàn hảo giữa thịt bò nướng, trứng ốp la lòng đào béo ngậy, thịt xông khói và phô mai cheddar.', loai: 'BurgerBo' },
    { id: 21, ten: 'Hawaiian Teriyaki Beef Burger', gia: 47000, hinh: 'hawaiian-teriyaki-beef.jpg', mota: 'Burger bò phủ sốt Teriyaki đậm đà, đi kèm một lát dứa nướng thơm ngọt thanh mát và hành tây tím.', loai: 'BurgerBo' },
    { id: 22, ten: 'Garlic Butter Steak Burger', gia: 44000, hinh: 'garlic-butter-steak.jpg', mota: 'Nhân bò dày mọng nước rưới sốt bơ tỏi thảo mộc tan chảy, kết hợp phô mai provolone và xà lách giòn.', loai: 'BurgerBo' },

    { id: 5, ten: 'Crispy Chicken Burger', gia: 45000, hinh: 'ccb.jpg', mota: ' Ức gà phi lê chiên xù giòn tan, kết hợp bắp cải bào sợi, dưa muối và sốt mayonnaise béo ngậy.', loai: 'BurgerGa', giam: 20 },
    { id: 6, ten: 'Spicy chicken Burger', gia: 45000, hinh: 'scb.jpg', mota: ' Gà chiên nhúng sốt dầu ớt cay kiểu Nashville, kèm salad bắp cải (coleslaw) và dưa chuột muối để cân bằng vị.', loai: 'BurgerGa' },
    { id: 7, ten: 'Honey chicken Burger', gia: 45000, hinh: 'hcb.jpg', mota: 'Gà chiên giòn rụm phủ lớp sốt mật ong óng ánh ngọt đậm đà, kết hợp xà lách tươi giòn và sốt mayonnaise béo nhẹ.', loai: 'BurgerGa', giam: 10 },
    { id: 8, ten: 'Chicken Parm Burger', gia: 45000, hinh: 'cpb.jpg', mota: 'Ức gà chiên xù phủ sốt cà chua marinara đậm đà và lớp phô mai mozzarella tan chảy đút lò chảy dẻo kiểu Ý.', loai: 'BurgerGa' },
    { id: 23, ten: 'Korean Yangnyeom Chicken Burger', gia: 56000, hinh: 'korean-yangnyeom-chicken.jpg', mota: 'Đùi gà rút xương chiên giòn áo sốt tương ớt Hàn Quốc cay ngọt, rắc mè rang và ăn kèm củ cải muối.', loai: 'BurgerGa' },
    { id: 24, ten: 'Buffalo Ranch Chicken Burger', gia: 54000, hinh: 'buffalo-ranch-chicken.jpg', mota: 'Gà chiên giòn phủ sốt cay Buffalo chua nhẹ kiểu Mỹ, cân bằng hoàn hảo với sốt kem thảo mộc Ranch béo mát.', loai: 'BurgerGa' },
    { id: 25, ten: 'Teriyaki Grilled Chicken Burger', gia: 52000, hinh: 'teriyaki-grilled-chicken.jpg', mota: 'Đùi gà nướng lửa hồng mềm mọng thấm đẫm sốt Teriyaki Nhật Bản, kết hợp hành boa-rô nướng và sốt mayo.', loai: 'BurgerGa' },
    { id: 26, ten: 'Salted Egg Crispy Chicken Burger', gia: 50000, hinh: 'salted-egg-crispy-chicken.jpg', mota: 'Ức gà chiên xù giòn rụm phủ lớp sốt trứng muối vàng óng béo bùi, thơm mùi lá cà ri và ớt sừng.', loai: 'BurgerGa' },
    { id: 27, ten: 'Garlic Parmesan Chicken Burger', gia: 55000, hinh: 'garlic-parmesan-chicken.jpg', mota: 'Gà chiên giòn rưới sốt bơ tỏi thơm nức, phủ phô mai Parmesan bào sợi mặn mà và xà lách Romaine tươi.', loai: 'BurgerGa' },

    { id: 9, ten: 'Crispy Fish Burger', gia: 45000, hinh: 'fb.jpg', mota: 'Phi lê cá biển chiên giòn, kết hợp sốt Tartar chua béo cổ điển và một lát phô mai.', loai: 'BurgerHS' },
    { id: 10, ten: 'Shrimp Patty Burger', gia: 45000, hinh: 'sb.jpg', mota: 'Chả tôm băm nguyên con chiên xù, giòn sần sật, đi kèm sốt mayonnaise cay nhẹ (Spicy Mayo).', loai: 'BurgerHS', giam: 15 },
    { id: 11, ten: 'Soft Shell Crab Burger', gia: 45000, hinh: 'Crb.jpg', mota: 'Nguyên một con cua lột chiên giòn rụm, kết hợp salad bắp cải và sốt bơ tỏi thơm lừng.', loai: 'BurgerHS' },
    { id: 12, ten: 'Salmon Teriyaki Burger', gia: 45000, hinh: 'tsb.jpg', mota: ' Nhân cá hồi áp chảo mềm mọng, phết sốt Teriyaki ngọt nhẹ kiểu Nhật, ăn kèm rong biển sợi.', loai: 'BurgerHS', giam: 20 },
    { id: 28, ten: 'Crispy Calamari Burger', gia: 44000, hinh: 'crispy-calamari.jpg', mota: 'Khoanh mực tươi tẩm bột chiên giòn sần sật, kết hợp sốt tỏi đen aioli béo ngậy và xà lách xoăn.', loai: 'BurgerHS' },
    { id: 29, ten: 'Lobster Roll Style Burger', gia: 49000, hinh: 'lobster-roll.jpg', mota: 'Thịt tôm hùm trộn sốt mayonnaise chanh dây và cần tây giòn ngọt, kẹp trong vỏ bánh nướng bơ thơm lừng.', loai: 'BurgerHS' },
    { id: 30, ten: 'Tuna Melt Burger', gia: 49000, hinh: 'tuna-melt.jpg', mota: 'Nhân cá ngừ đại dương áp chảo vừa chín tới, phủ phô mai cheddar nướng chảy xém và sốt mù tạt vàng.', loai: 'BurgerHS' },
    { id: 31, ten: 'Garlic Butter Shrimp Burger', gia: 47000, hinh: 'garlic-butter-shrimp.jpg', mota: 'Tôm sú tươi nguyên con áp chảo bơ tỏi thơm lừng, ăn kèm bơ tươi cắt lát và sốt cocktail chua ngọt.', loai: 'BurgerHS' },
    { id: 32, ten: 'Crab Cake Burger', gia: 43000, hinh: 'crab-cake.jpg', mota: 'Chả thịt cua biển gỡ tay chiên áp chảo vàng ruộm, kết hợp sốt Remoulade cay nhẹ và cà chua chín mọng.', loai: 'BurgerHS' },
    { id: 33, ten: 'Tempura Prawn Burger', gia: 43000, hinh: 'tempura-prawn.jpg', mota: 'Tôm sú chiên bột Tempura giòn rụm kiểu Nhật, kết hợp sốt tương ngọt dịu, gừng hồng và xà lách.', loai: 'BurgerHS' },

    { id: 13, ten: 'Green Earth Veggie Burger', gia: 45000, hinh: 'geb.jpg', mota: 'Nhân chả làm từ các loại đậu và khoai tây, kết hợp xà lách, cà chua và sốt quả bơ (guacamole).', loai: 'BurgerChay' },
    { id: 14, ten: 'Crispy Tofu Burger', gia: 45000, hinh: 'tofub.jpg', mota: 'Đậu hũ tươi tẩm bột chiên xù ngoài giòn trong mịn, kết hợp sốt tương đen ngọt nhẹ và rau mầm tươi mát.', loai: 'BurgerChay', giam: 10 },
    { id: 15, ten: 'Avocado Grilled Chicken Burger', gia: 45000, hinh: 'agcb.jpg', mota: 'Phi lê ức gà áp chảo (không chiên), kết hợp bơ tươi cắt lát, phù hợp cho người tập gym hoặc ăn kiêng.', loai: 'BurgerChay' },
    { id: 16, ten: 'Falafel Veggie Burger', gia: 45000, hinh: 'fvg.jpg', mota: '• Nhân đậu gà nghiền chiên giòn rụm đậm đà gia vị, ăn kèm xà lách tươi mát và sốt sữa chua Hy Lạp thanh đạm.', loai: 'BurgerChay' },
    { id: 34, ten: 'Portobello Mushroom Burger', gia: 55000, hinh: 'portobello-mushroom.jpg', mota: 'Nguyên tai nấm Portobello khổng lồ nướng bơ thực vật mọng nước, kết hợp phô mai chay và sốt giấm balsamic.', loai: 'BurgerChay' },
    { id: 35, ten: 'Black Bean Chipotle Burger', gia: 40000, hinh: 'black-bean-chipotle.jpg', mota: 'Nhân chả đậu đen nghiền trộn bắp ngọt và gia vị Mexico, ăn kèm hành tây tím, ngò rí và sốt bơ.', loai: 'BurgerChay', giam: 15 },
    { id: 36, ten: 'Beetroot & Quinoa Burger', gia: 43000, hinh: 'beetroot-quinoa.jpg', mota: 'Chả củ dền đỏ tươi kết hợp hạt diêm mạch giàu dinh dưỡng, dùng kèm rau chân vịt và sốt tahini mè rang.', loai: 'BurgerChay' },
    { id: 37, ten: 'Eggplant Parmigiana Burger', gia: 57000, hinh: 'eggplant-parmigiana.jpg', mota: 'Cà tím thái lát dày tẩm bột chiên giòn, phủ sốt cà chua Ý đậm đà, húng quế tươi và phô mai tan chảy.', loai: 'BurgerChay' },
    { id: 38, ten: 'BBQ Jackfruit Burger', gia: 42000, hinh: 'bbq-jackfruit.jpg', mota: 'Mít non xé sợi hầm mềm thấm đẫm sốt BBQ xông khói đậm vị, ăn kèm salad bắp cải trộn giòn mát.', loai: 'BurgerChay' }

]

let dm = ["BurgerBo","BurgerGa","BurgerHS","BurgerChay"];
let danhmuc = ["BurgerBo","BurgerGa","BurgerHS","BurgerChay"];



