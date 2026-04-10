"use client";

type Props = {
    data: any;
};

export default function InvitationTemplate({ data }: Props) {
    const e = data.event;
    const love = data.loveSection;

    return (
        <div className="relative w-full overflow-hidden">

            <div className="relative w-full">
                <img
                    src="/images/frame-flower.png"
                    alt="frame"
                    className="w-full h-auto block"
                />

                <div className="absolute inset-0 flex flex-col items-center z-10 text-center mt-14 px-6">
                    <div className="flex justify-center gap-16 text-[18px] tracking-[0.1em] text-[#b8a16b] font-serif-custom font-bold mb-6">
                        <span>YOU ARE</span>
                        <span>THE LOVE OF</span>
                        <span>MY LIFE</span>
                    </div>

                    {/* ✨ TITLE */}
                    <img
                        src="/text/we-got-married.png"
                        alt="title"
                        className="mx-auto mt-[5%] w-[80%]"
                    />

                    {/* 🌿 CIRCLE/CONTENT AREA */}
                    {/* Dùng flex-1 để nội dung tự căn giữa vùng trống */}
                    <div className="flex-1 w-full flex flex-col items-center justify-center ">

                        <img
                            src="/text/the-wedding-of.png"
                            alt="subtitle"
                            className="w-[25%] mb-2 opacity-80"
                        />
                        {/* Monogram ĐT */}
                        <div className="relative w-[80px] h-[80px] mt-6 flex items-center justify-center scale-75 sm:scale-100">
                            {/* Chữ Đ nằm dưới */}
                            <span className="absolute text-[100px] text-[#aea47c] font-serif left-0 leading-none z-0">
                                Đ
                            </span>

                            {/* Chữ T nằm trên (z-index cao hơn và chỉnh vị trí một chút để đè đẹp hơn) */}
                            <span className="absolute text-[100px] text-[#aea47c] font-serif left-6 top-8 leading-none z-10">
                                T
                            </span>
                        </div>

                        {/* Names */}
                        <div className="text-gray-700 w-full mt-10 px-4">
                            <div className="flex justify-center items-center gap-4 sm:gap-10">
                                <div className="text-center">
                                    <p className="text-[14px] tracking-widest text-[#858e83] uppercase">Groom</p>
                                    <div className="h-[2px] w-24 bg-[#cfcfcf] mx-auto my-1"></div>
                                    <p className="text-[24px] sm:text-[24px] text-[#858e83] whitespace-nowrap">{data.groom}</p>
                                    <div className="h-[2px] w-24 bg-[#cfcfcf] mx-auto my-1"></div>
                                </div>

                                <span className="text-[#858e83] text-[28px]">&</span>

                                <div className="text-center ">
                                    <p className="text-[14px] tracking-widest text-[#858e83] uppercase">Bride</p>
                                    <div className="h-[2px] w-24 bg-[#cfcfcf] mx-auto my-1"></div>
                                    <p className="text-[24px] sm:text-[24px] text-[#858e83] whitespace-nowrap">{data.bride}</p>
                                    <div className="h-[2px] w-24 bg-[#cfcfcf] mx-auto my-1"></div>
                                </div>
                            </div>
                        </div>

                        {/* Date & Quote */}
                        <div className="">
                            <p className="text-[24px] text-[#858e83] font-medium">{data.date}</p>
                            <p className="text-sm font-serif text-[18px] text-[#858e83] whitespace-pre-line">
                                {data.quote}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="relative w-full bg-[#edeceb] text-center overflow-hidden">

                {/* 🌿 Ornament */}
                <img
                    src="/images/top-ornament.png"
                    className="absolute top-5 left-6 w-[90%] opacity-80"
                    alt=""
                />

                {/* 🌸 Flower */}
                <div
                    className="absolute inset-0 bg-no-repeat bg-center"
                    style={{
                        backgroundImage: "url('/images/flower-side.png')",
                        backgroundSize: "contain",
                    }}
                />

                {/* CONTENT */}
                <div className="relative z-10 px-6 max-w-[420px] mx-auto mt-16">

                    {/* TITLE */}
                    <h2 className="font-lavishly text-[54px] text-[#b8a16b] font-[var(--font-script)]">
                        {e.title}
                    </h2>

                    {/* SUB */}
                    <p className="mt-4 font-serif-custom font-bold uppercase tracking-[0.4em] text-[14px] text-[#858e83] text-center">
                        {e.subtitle}
                    </p>
                    {/* LINE */}
                    <div className="h-[60px] my-4 flex justify-center">
                        <div className="w-[1px] h-full bg-gray-300"></div>
                    </div>

                    {/* INVITE */}
                    <p className="font-serif-custom font-bold uppercase text-[14px] text-[#858e83] mt-2 mb-2">
                        {e.inviteText}
                    </p>

                    {/* NAME (SERIF ITALIC - giống PDF) */}
                    <p className="font-lavishly text-[36px] text-[#858e83] mt-2 opacity-90">
                        {e.inviteName}
                    </p>
                    {/* LINE */}
                    <div className="h-[60px] my-4 flex justify-center">
                        <div className="w-[1px] h-full bg-gray-300"></div>
                    </div>

                    <p className="font-serif-custom font-bold uppercase text-[14px] tracking-[0.25em] text-[#858e83] leading-relaxed max-w-[100%] mx-auto uppercase">
                        {e.description}
                    </p>
                    {/* DAY */}
                    <div className="mt-15 inline-block rounded-sm bg-[#c8be92] px-8 py-1 text-[15px] text-[#697167] tracking-widest">
                        {e.dayLabel}
                    </div>

                    {/* TIME */}
                    <div className="mt-1 text-[44px] tracking-[0.35em] text-[#697167] font-serif">
                        {e.time}
                    </div>

                </div>

                {/* 🎯 DATE BOX FULL WIDTH */}
                <div className="w-full bg-[#8f93b5] text-white py-2">
                    <div className="flex justify-center items-end gap-8">

                        {/* Cột Ngày */}
                        <div className="text-center">
                            {/* Con số dùng font Serif cứng cáp */}
                            <p className="font-serif-custom text-[36px] leading-none">{e.day}</p>
                            <span className="font-lavishly text-[20px] mt-1 block">
                                Ngày
                            </span>
                        </div>

                        {/* Dấu gạch ngang */}
                        <span className="pb-6 text-[28px] font-serif-custom">-</span>

                        {/* Cột Tháng */}
                        <div className="text-center">
                            <p className="font-serif-custom text-[36px] leading-none">{e.month}</p>
                            <span className="font-lavishly text-[20px] mt-1 block">
                                Tháng
                            </span>
                        </div>

                        <span className="pb-6 text-[28px] font-serif-custom">-</span>

                        {/* Cột Năm */}
                        <div className="text-center">
                            <p className="font-serif-custom text-[36px] leading-none">{e.year}</p>
                            <span className="font-lavishly text-[20px] mt-1 block">
                                Năm
                            </span>
                        </div>

                    </div>

                    {/* Phần ngày âm lịch dùng font Serif và in nghiêng */}
                    <p className="font-serif-custom text-[18px] mt-1 opacity-90 text-center italic">
                        {e.lunar}
                    </p>
                </div>

            </div>

            {/* ================= CEREMONY SECTION ================= */}
            <div className="relative w-full bg-[#edeceb] text-center pt-16 pb-0 overflow-hidden font-[var(--font-lavishly)]">

                <div
                    className="absolute mt-30 inset-0 z-0 bg-no-repeat bg-[length:100%_auto]"
                    style={{
                        backgroundImage: "url('/images/flower-side.png')",
                        backgroundPosition: "left top, right top",
                    }}
                />

                {/* CONTENT */}
                <div className="relative z-10 px-6 mb-30">

                    {/* TITLE */}
                    <h3 className="text-[20px] font-serif-custom font-bold uppercase tracking-[0.25em] text-[#6b7a7a] leading-relaxed whitespace-pre-line">
                        {data.ceremony.title}
                    </h3>

                    <p className="mt-4 text-[16px] font-serif-custom font-bold uppercase tracking-[0.1em] text-[#6b7a7a] leading-loose whitespace-pre-line font-serif-custom uppercase max-w-[280px] mx-auto text-center">
                        {data.ceremony.address}
                    </p>

                    {/* MAP + TEXT */}
                    <div className="mt-6 flex items-center justify-center ">

                        {/* TEXT */}
                        <div className=" ml-10 text-[16px] font-serif-custom font-bold uppercase text-[#6b7a7a] whitespace-pre-line">
                            <p>{data.ceremony.mapNote}</p>
                            <p className="mt-2 tracking-widest">
                                {data.ceremony.callText}
                            </p>
                        </div>

                        {/* MAP */}
                        <div className="w-[180px] h-[180px] pb-10 rounded-xl overflow-hidden">
                            <img
                                src="/images/map.png"
                                className="w-full h-full object-contain"
                                alt="map"
                            />
                        </div>

                    </div>

                    {/* LINE */}
                    <div className=" flex justify-center mb-10">
                        <div className="w-[1px] h-[50px] bg-gray-300"></div>
                    </div>

                    {/* CEREMONY TITLE */}
                    <p className="text-[16px] font-serif-custom font-bold uppercase tracking-[0.3em] text-[#6b7a7a] whitespace-pre-line">
                        {data.ceremony.ceremonyTitle}
                    </p>

                    {/* DAY */}
                    <p className="mt-12 text-[18px] font-serif-custom font-bold uppercase text-[#6b7a7a]">
                        {data.ceremony.dayLabel}
                    </p>

                    {/* TIME */}
                    <p className="text-[58px] font-serif-custom font-bold uppercase text-[#b8a16b] leading-none">
                        {data.ceremony.time}
                    </p>

                    {/* NOTE */}
                    <p className="text-[16px] font-serif-custom font-bold uppercase text-[#6b7a7a] italic">
                        {data.ceremony.note}
                    </p>

                    {/* DATE */}
                    <p className=" text-[18px] font-serif-custom font-bold uppercase text-[#6b7a7a]">
                        {data.ceremony.date}
                    </p>

                </div>

                {/* 🌸 VÒNG HOA (DÙNG BACKGROUND - FIX KHOẢNG TRẮNG) */}
                <div
                    className="absolute bottom-0 top-130 left-0 w-full h-[350px] bg-no-repeat bg-bottom bg-contain z-0"
                    style={{
                        backgroundImage: "url('/images/flower-bottom.png')",
                    }}
                />

            </div>
            {/* ================= LOVE SECTION ================= */}
            <div className="love-section relative w-full bg-[#edeceb] text-center py-4 overflow-hidden font-[var(--font-lavishly)]">

                {/* 🌸 BACKGROUND HOA 2 BÊN */}
                <div
                    className="absolute inset-0 z-0 bg-no-repeat mt-150"
                    style={{
                        backgroundImage: "url('/images/flower-side.png')",
                        backgroundSize: "contain",
                        backgroundPosition: "center top",
                    }}
                />

                {/* ================= CONTENT ================= */}
                <div className="relative z-10 px-6">

                    {/* ===== TITLE ===== */}
                    <h2 className="text-[66px] font-lavishly text-[#b8a16b] whitespace-pre-line">
                        {data.loveSection.title}
                    </h2>

                    {/* ===== IMAGE CHÍNH ===== */}
                    <div className="mt-8 flex justify-center">
                        <img
                            src="/images/couple.png"
                            className="w-[330px]"
                            alt="couple"
                        />
                    </div>

                    {/* ===== HOA NHỎ ===== */}
                    <div className="mt-4 flex justify-center">
                        <img
                            src="/images/flower-small.png"
                            className="w-[120px]"
                            alt="flower"
                        />
                    </div>

                    {/* ===== SUB TITLE ===== */}
                    <h3 className="mt-6 text-[58px] font-lavishly text-[#b8a16b]">
                        {data.loveSection.subTitle}
                    </h3>

                    {/* ===== DESCRIPTION ===== */}
                    <p className="mt-4 text-[17px] text-[#6b7a7a] leading-relaxed max-w-[300px] mx-auto font-serif whitespace-pre-line">
                        {data.loveSection.description}
                    </p>
                    <div className="mt-10 flex justify-center">
                        <img
                            src="/images/couple-full.png"
                            className="w-[85%] max-w-[320px] object-cover"
                            alt="couple-full"
                        />
                    </div>

                </div>
            </div>

            {/* ================= PARENTS SECTION ================= */}
            <div className="parents-section relative w-full bg-[#edeceb] text-center py-4">

                {/* ===== TITLE (Tên Cô dâu - Chú rể so le) ===== */}
                <div className="flex flex-col items-center w-full mt-10">

                    {/* Tên Chú Rể - Căn trái một chút */}
                    <p className="text-[52px] font-serif-custom font-medium text-[#b8a16b] self-start ml-16 leading-tight">
                        {data.parentsSection.titleTop}
                    </p>

                    {/* Tên Cô Dâu - Căn phải một chút để tạo độ so le */}
                    <p className="text-[52px] font-serif-custom font-medium text-[#b8a16b] self-end mr-16 mt-[-10px] leading-tight">
                        {data.parentsSection.titleBottom}
                    </p>

                </div>
                {/* ===== 2 IMAGE ===== */}
                <div className="mt-10 flex justify-center gap-4 px-6">

                    {/* GROOM */}
                    <div className="w-[45%]">
                        <img
                            src="/images/groom.png"
                            className="w-full object-cover border border-[#b8a16b]"
                            alt="groom"
                        />

                    </div>


                    {/* BRIDE */}
                    <div className="w-[45%]">
                        <img
                            src="/images/bride.png"
                            className="w-full object-cover border border-[#b8a16b]"
                            alt="bride"
                        />
                    </div>

                </div>

                {/* ===== INFO ===== */}
                <div className="mt-8 flex justify-center gap-10 px-14 text-[#6b7a7a] font-serif-custom font-bold uppercase">

                    {/* NHÀ TRAI */}
                    <div className="w-1/2 text-center ">
                        <div className="bg-[#8f93b5] text-white py-1 text-[16px] tracking-widest mb-3">
                            {data.parentsSection.groomSide.label}
                        </div>

                        <p className="text-[15px]">{data.parentsSection.groomSide.father}</p>
                        <p className="text-[16px]">{data.parentsSection.groomSide.mother}</p>
                        <p className="text-[16px] mt-1 italic">
                            {data.parentsSection.groomSide.address}
                        </p>
                    </div>

                    {/* NHÀ GÁI */}
                    <div className="w-1/2 text-center">
                        <div className="bg-[#8f93b5] text-white py-1 text-[16px] tracking-widest mb-3">
                            {data.parentsSection.brideSide.label}
                        </div>

                        <p className="text-[15px]">{data.parentsSection.brideSide.father}</p>
                        <p className="text-[16px]">{data.parentsSection.brideSide.mother}</p>
                        <p className="text-[16px] mt-1 italic">
                            {data.parentsSection.brideSide.address}
                        </p>
                    </div>

                </div>

            </div>
            {/* ================= STORY SECTION ================= */}
            <div className="story-section relative w-full bg-[#edeceb] py-4 overflow-hidden">

                {/* ===== IMAGE CHÍNH ===== */}
                <div className="flex justify-center">
                    <img
                        src="/images/story-main.png"
                        className="w-[85%] max-w-[360px] object-cover"
                        alt="story"
                    />
                </div>

                {/* ===== DOTS ===== */}
                <div className="flex justify-center ml-75 gap-2 mt-4">
                    <div className="w-3 h-3 bg-[#b8a16b] rounded-full"></div>
                    <div className="w-3 h-3 bg-[#d6c79c] rounded-full"></div>
                    <div className="w-3 h-3 bg-[#d6c79c] rounded-full"></div>
                </div>

                {/* ===== CONTENT ===== */}
                <div className="mt-10 px-6 flex justify-between items-start gap-6 max-w-[420px] mx-auto">

                    {/* TEXT */}
                    <div className="w-[55%] text-[18px] text-[#4a4a4a] leading-relaxed whitespace-pre-line font-serif-custom font-medium antialiased">
                        {data.storySection.content}
                    </div>
                    {/* HOA */}
                    <div className="w-[50%] mt-10 flex justify-end">
                        <img
                            src="/images/story-flower.png"
                            className="w-[200px] h-[420px] object-contain"
                            alt="flower"
                        />
                    </div>

                </div>

            </div>
            {/* ================= WELCOME SECTION ================= */}
            <div className="welcome-section relative w-full bg-[#edeceb] py-4 text-center overflow-hidden">

                {/* 🌸 HOA 2 BÊN */}
                <div
                    className="absolute inset-0 z-0 bg-no-repeat"
                    style={{
                        backgroundImage: "url('/images/flower-side.png')",
                        backgroundSize: "contain",
                        backgroundPosition: "center",
                    }}
                />

                {/* ===== CONTENT ===== */}
                <div className="relative z-10 px-6 max-w-[420px] mx-auto">

                    {/* TITLE */}
                    <h2 className="text-[52px] font-lavishly leading-tight text-[#b8a16b] font-[var(--font-lavishly)] whitespace-pre-line">
                        {data.welcomeSection.title}
                    </h2>

                    {/* TEXT */}
                    <p className="mt-6 text-[16px] text-[#6b7a7a] text-right leading-relaxed whitespace-pre-line font-serif-custom font-medium antialiased max-w-[300px] mx-auto">
                        {data.welcomeSection.description}
                    </p>

                    {/* IMAGE */}
                    <div className="mt-10 flex justify-center">
                        <img
                            src="/images/welcome-couple.png"
                            className="w-[85%] max-w-[320px] object-cover"
                            alt="welcome"
                        />
                    </div>
                    <div className="flex justify-center gap-2 mt-4">
                        <div className="w-3 h-3 bg-[#b8a16b] rounded-full"></div>
                        <div className="w-3 h-3 bg-[#d6c79c] rounded-full"></div>
                        <div className="w-3 h-3 bg-[#d6c79c] rounded-full"></div>
                    </div>

                </div>
            </div>
            {/* ================= TIMELINE SECTION ================= */}
            <div className="relative w-full bg-[#edeceb] text-center py-8 px-6 overflow-hidden">

                {/* ===== TEXT CONG (SVG CHUẨN) ===== */}
                <div className="flex justify-center -mb-35 relative z-20">
                    <svg width="320" height="180" viewBox="0 0 320 180">
                        <defs>
                            <path
                                id="curve-final"
                                d="M 40 140 A 120 120 0 0 1 280 140"
                                fill="transparent"
                            />
                        </defs>
                        <text
                            fill="#6b7a7a"
                            className="font-serif-custom"
                            style={{
                                fontSize: '25px',
                                letterSpacing: '6px',
                                textTransform: 'uppercase',
                                fontWeight: '500'
                            }}
                        >
                            <textPath href="#curve-final" startOffset="50%" textAnchor="middle">
                                {data.timelineSection.topText}
                            </textPath>
                        </text>
                    </svg>
                </div>
                {/* ===== HOA + DATE ===== */}
                <div className="relative flex justify-center z-10">
                    {/* LEFT DATE */}
                    <span className="absolute left-[60px] mt-50 -translate-y-1/2 text-[18px] text-[#6b7a7a]">
                        {data.timelineSection.leftDate}
                    </span>

                    {/* FLOWER */}
                    <img
                        src="/images/flower-small.png"
                        className="w-[300px]"
                        alt="flower"
                    />
                    {/* RIGHT YEAR */}
                    <span className="absolute right-[50px] mt-50 -translate-y-1/2 text-[18px] text-[#6b7a7a]">
                        {data.timelineSection.rightYear}
                    </span>

                </div>

                {/* ===== TIME ===== */}
                <div className=" text-[72px] text-[#b8a16b] font-serif leading-none tracking-[0.05em]">
                    {data.timelineSection.time}
                </div>

                {/* ===== DAY ===== */}
                <p className="mt-2 text-[18] font-serif-custom font-bold uppercase tracking-[0.2em] text-[#6b7a7a]">
                    {data.timelineSection.day}
                </p>

                {/* ===== LUNAR ===== */}
                <p className="text-[17px] font-serif-custom font-bold uppercase text-[#6b7a7a] mt-1">
                    {data.timelineSection.lunar}
                </p>

                {/* ===== LINE ===== */}
                <div className="my-2 flex justify-center">
                    <div className="w-[1px] h-[60px] bg-gray-500 opacity-70"></div>
                </div>

                {/* ===== DESCRIPTION ===== */}
                <p className="text-[15px] text-[#6b7a7a] leading-[1.2] whitespace-pre-line max-w-[390px] mx-auto font-serif-custom font-bold uppercase">
                    {data.timelineSection.description}
                </p>

            </div>

            {/* ================= SWEET SECTION ================= */}
            <div className="relative w-full bg-[#edeceb] text-center py-2 overflow-hidden">

                {/* 🌸 HOA 2 BÊN */}
                <div
                    className="absolute inset-0 z-0 bg-no-repeat"
                    style={{
                        backgroundImage: "url('/images/flower-side.png')",
                        backgroundSize: "contain",
                        backgroundPosition: "center top",
                    }}
                />

                {/* ===== CONTENT ===== */}
                <div className="relative z-10 pt-15 px-6">

                    {/* ===== TITLE ===== */}
                    <div className="flex flex-col w-full px-6 mb-10 relative z-10 antialiased">

                        {/* Dòng 1: Sweet - Nằm lệch trái */}
                        <h2 className="text-[50px] font-lavishly text-[#b8a16b] leading-tight ">
                            Sweet
                        </h2>

                        {/* Dòng 2: Wedding - Nằm lệch sang phải so với dòng 1 */}
                        <h2 className="text-[50px] font-lavishly text-[#b8a16b] leading-tight ml-28 ">
                            Wedding
                        </h2>

                        {/* Dòng 3: Invitation - Nằm lệch phải so với dòng 2 */}
                        <h2 className="text-[50px] font-lavishly text-[#b8a16b] leading-tight  mt-[-15px]">
                            Invitation
                        </h2>

                    </div>

                    {/* ===== TEXT ===== */}
                    <p className="mt-6 text-[16px] text-[#6b7a7a] leading-loose max-w-[390px] mx-auto font-serif-custom font-bold uppercase">
                        {data.sweetSection.description}
                    </p>

                    {/* ===== IMAGE ===== */}
                    <div className="mt-10 flex justify-center">
                        <img
                            src="/images/sweet.png"
                            className="w-[95%] max-w-[420px] object-cover"
                            alt="sweet"
                        />
                    </div>
                    <div className="flex justify-center gap-2 mt-4">
                        <div className="w-3 h-3 bg-[#b8a16b] rounded-full"></div>
                        <div className="w-3 h-3 bg-[#d6c79c] rounded-full"></div>
                        <div className="w-3 h-3 bg-[#d6c79c] rounded-full"></div>
                    </div>

                </div>
            </div>
            {/* ================= RSVP SECTION ================= */}
            <div className="relative w-full bg-[#edeceb] text-center pt-6 pb-20 overflow-hidden">

                {/* 🌸 HOA 2 BÊN */}
                <div
                    className="absolute inset-0 bg-no-repeat z-0 mt-20"
                    style={{
                        backgroundImage: "url('/images/flower-side.png')",
                        backgroundSize: "contain",
                        backgroundPosition: "center top",
                    }}
                />


                <div className="relative z-10 px-6">

                    {/* ===== TITLE ===== */}
                    <h2 className="text-[24px] font-serif-custom font-bold tracking-[0.3em] text-[#6b7a7a]">
                        {data.rsvpSection.title}
                    </h2>

                    <p className="mt-2 text-[20px] leading-relaxed whitespace-pre-line font-serif-custom font-medium antialiased text-gray-500 italic">
                        {data.rsvpSection.question}
                    </p>

                    {/* ===== DOT LINE ===== */}
                    <div className="mt-8 flex justify-center gap-6">

                        {/* DOT LINE */}
                        <img src="/images/dots.png" className="h-[180px] ml-30" alt="" />

                        {/* TEXT BÊN PHẢI */}
                        <div className="flex flex-col justify-between text-[20px] text-[#6b7a7a] text-left leading-relaxed whitespace-pre-line font-serif-custom font-medium antialiased">

                            <p className="whitespace-pre-line">
                                {data.rsvpSection.acceptText}
                            </p>

                            <p className="whitespace-pre-line">
                                {data.rsvpSection.declineText}
                            </p>

                        </div>

                    </div>

                    {/* ===== QUANTITY ===== */}
                    <p className="mt-10 text-[18px] font-serif-custom font-bold tracking-[0.1em] text-[#6b7a7a]">
                        {data.rsvpSection.quantityLabel}
                    </p>

                    <div className="mt-4 flex justify-center items-center gap-6">
                        <span className="text-[32px] text-[#b8a16b] font-serif">01</span>

                        <button className="bg-[#8f93b5] text-white leading-relaxed whitespace-pre-line font-serif-custom font-medium antialiased px-6 py-2 tracking-widest text-[12px] rounded-sm">
                            {data.rsvpSection.confirmBtn}
                        </button>
                    </div>

                    {/* ===== GIFT ===== */}
                    <p className="mt-12 text-[25px] font-serif-custom font-boldtracking-[0.3em] text-[#6b7a7a]">
                        {data.rsvpSection.giftTitle}
                    </p>

                    {/* 👉 CHUNG: 2 BOX + LABEL */}
                    {data.type === "chung" ? (
                        <div className="mt-6 flex justify-center gap-6">

                            {/* NHÀ TRAI */}
                            <div className="text-center leading-relaxed whitespace-pre-line font-serif-custom font-medium antialiased">
                                <div className="bg-[#8f93b5] p-6 rounded-xl">
                                    <img src="/images/gift.png" className="w-[60px]" />
                                </div>
                                <p className="mt-2 text-[18px] tracking-widest text-[#6b7a7a]">
                                    NHÀ TRAI
                                </p>
                            </div>

                            {/* NHÀ GÁI */}
                            <div className="text-center leading-relaxed whitespace-pre-line font-serif-custom font-medium antialiased">
                                <div className="bg-[#8f93b5] p-6 rounded-xl">
                                    <img src="/images/gift.png" className="w-[60px]" />
                                </div>
                                <p className="mt-2 text-[18px] tracking-widest text-[#6b7a7a]">
                                    NHÀ GÁI
                                </p>
                            </div>

                        </div>
                    ) : (
                        // 👉 RIÊNG: 1 BOX
                        <div className="mt-6 flex justify-center">
                            <div className="bg-[#8f93b5] p-8 rounded-xl">
                                <img src="/images/gift.png" className="w-[50px]" />
                            </div>
                        </div>
                    )}

                    {/* ===== THANK YOU ===== */}
                    <p className="mt-10 text-[20px] font-serif-custom font-bold text-[#6b7a7a] max-w-[260px] mx-auto">
                        {data.rsvpSection.thankYou}
                    </p>
                    {/* 🌸 HOA DƯỚI */}
                    <img
                        src="/images/flower-b.png"
                        className="absolute -bottom-20 left-0   w-full z-0"
                        alt=""
                    />
                </div>
            </div>
        </div>
    );
}