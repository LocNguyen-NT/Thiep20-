document.addEventListener('DOMContentLoaded', () => {
    const cardContainer = document.getElementById('card-container');
    const envelope = document.getElementById('envelope');
    const cardContent = document.getElementById('card-content');
    
    // Hàm xử lý khi người dùng nhấp vào để mở thiệp
    const openCardHandler = () => {
        if (!cardContainer.classList.contains('open')) {
            // 1. Thêm lớp 'open' để kích hoạt hoạt ảnh trượt của CSS
            cardContainer.classList.add('open');
            
            // 2. Đặt hẹn giờ để ẩn hoàn toàn phong bì sau khi hoạt ảnh kết thúc
            setTimeout(() => {
                envelope.style.display = 'none';
                cardContent.classList.remove('hidden');
                
                // 3. Gỡ bỏ trình nghe sự kiện sau khi thiệp đã mở
                cardContainer.removeEventListener('click', openCardHandler); 
            }, 800); // Thời gian này phải khớp với thời gian transition (0.8s) trong CSS
        }
    };

    // Gán trình xử lý nhấp chuột cho toàn bộ container
    cardContainer.addEventListener('click', openCardHandler);
    
    // Đảm bảo nội dung thiệp bị ẩn lúc ban đầu
    cardContent.classList.add('hidden');
});