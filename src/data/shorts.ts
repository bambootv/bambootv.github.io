// Short videos shown on /random/, embedded from YouTube by link. To add one, add an entry.
// `topic` and `series` are folder names under src/content/topics/<lang>/; `series` is optional.
export interface ShortSource {
	// A YouTube link: /shorts/<id>, /watch?v=<id> or youtu.be/<id>
	url: string;
	title: string;
	// YouTube channel the video comes from
	channel: string;
	topic: string;
	series?: string;
}

export const shorts: ShortSource[] = [
	// Trí tuệ
	{
		url: 'https://www.youtube.com/shorts/tZstL2MH8aI',
		title: 'Bác Tư: Con cháu ta phải học lịch sử',
		channel: 'Pháp Thoại Vô Biên',
		topic: 'tri-tue',
	},
	{
		url: 'https://www.youtube.com/shorts/hvfcqM1ICT4',
		title: '5 bước thiết lập tư duy phản biện để không bị dắt mũi trên không gian mạng',
		channel: '1 Phút Thông Thái',
		topic: 'tri-tue',
		series: 'tu-duy-ro-rang',
	},
	{
		url: 'https://www.youtube.com/shorts/ggr6zlonOrg',
		title: 'Cách học nhớ lâu hơn mà ít ai dùng',
		channel: 'Mind Lens',
		topic: 'tri-tue',
		series: 'hoc-cach-hoc',
	},

	// Tâm thức
	{
		url: 'https://www.youtube.com/shorts/URPvgEbesM8',
		title: 'Thiền ngay trong việc nhà | Chánh niệm mỗi ngày',
		channel: 'Chùa Thuỷ Long',
		topic: 'tam-thuc',
		series: 'tu-duong-moi-ngay',
	},
	{
		url: 'https://www.youtube.com/shorts/VgvwUwBm4fk',
		title: 'Thiền hành: bắt đầu từ cảm giác bàn chân chạm đất',
		channel: 'Chánh Niệm Tự Nhiên',
		topic: 'tam-thuc',
	},
	{
		url: 'https://www.youtube.com/shorts/VSr_Zhl7LnE',
		title: '3 bài tập thở mầu nhiệm - thiền sư Nhất Hạnh',
		channel: 'Niệm Định Tuệ',
		topic: 'tam-thuc',
	},

	// Thân - Sức khoẻ
	{
		url: 'https://www.youtube.com/shorts/VvAjrZqEBkI',
		title: 'Bài tập thở 4-7-8 | Giúp tâm trí thư giãn, giảm lo âu và dễ ngủ hơn',
		channel: 'Hoàng Uyên Yoga',
		topic: 'than-suc-khoe',
		series: 'an-ngu-tho',
	},
	{
		url: 'https://www.youtube.com/shorts/M55x6PzSSsk',
		title: 'Đỡ đau lưng dân văn phòng: 4 thói quen đơn giản',
		channel: 'Nhà Thuốc Nguyễn Tĩnh',
		topic: 'than-suc-khoe',
	},

	// Công việc
	{
		url: 'https://www.youtube.com/shorts/Zil5cq-D8x8',
		title: 'Lập trình web có hết thời không',
		channel: 'Dũng Lại Lập Trình',
		topic: 'cong-viec',
		series: 'lap-trinh-web-fullstack',
	},
	{
		url: 'https://www.youtube.com/shorts/QkAaYxWEo3c',
		title: 'Quản lý thời gian: Chọn 3 việc chính mỗi ngày',
		channel: 'A Little Daily',
		topic: 'cong-viec',
		series: 'lam-viec-hieu-qua',
	},

	// Kết nối
	{
		url: 'https://www.youtube.com/shorts/KhSF2AZ4KR4',
		title: 'Chiến lược cải thiện kỹ năng lắng nghe trong giao tiếp',
		channel: 'Phạm Tiến Dũng',
		topic: 'ket-noi',
		series: 'ky-nang-giao-tiep',
	},
	{
		url: 'https://www.youtube.com/shorts/_q6BR6liW0k',
		title: 'Biểu hiện của một người thực sự lắng nghe bạn',
		channel: 'THALIC VOICE - Học viện Giọng nói và Kỹ năng',
		topic: 'ket-noi',
	},
	{
		url: 'https://www.youtube.com/shorts/lns_BbtkaFE',
		title: '5 điều cha mẹ vô tình khiến con cái đau lòng nhất',
		channel: "I'm not tired",
		topic: 'ket-noi',
		series: 'gia-dinh-va-ban-be',
	},

	// Tài chính
	{
		url: 'https://www.youtube.com/shorts/cy0UesMh_ec',
		title: 'Quy tắc 6 chiếc lọ quản lý tài chính cá nhân',
		channel: 'Học Viện Doanh Nhân',
		topic: 'tai-chinh',
		series: 'quan-ly-thu-chi',
	},
	{
		url: 'https://www.youtube.com/shorts/s9tFnL3Q29w',
		title: 'Lãi kép là gì? Một triệu đồng gửi 20 năm thành bao nhiêu',
		channel: 'Tiền Vận Hành Thế Nào',
		topic: 'tai-chinh',
		series: 'tiet-kiem-va-dau-tu',
	},
];
