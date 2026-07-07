const schedules = [
  {
    time: "09:00",
    title: "登校",
    place: "大学へ移動",
    active: false,
  },
  {
    time: "10:40",
    title: "Webプログラミング",
    place: "進行中",
    active: true,
  },
  {
    time: "12:10",
    title: "昼休み",
    place: "食堂",
    active: false,
  },
  {
    time: "13:00",
    title: "ソフトウェア工学",
    place: "5号館203教室",
    active: false,
  },
  {
    time: "16:30",
    title: "アルバイト",
    place: "コンビニ",
    active: false,
  },
];

export default function Timeline() {
  return (
    <section className="mt-8">

      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold">
          今日のタイムライン
        </h2>

        <span className="text-sm text-slate-400">
          {schedules.length}件
        </span>
      </div>

      <div className="relative border-l-2 border-slate-200 ml-5">

        {schedules.map((item, index) => (
          <div key={index} className="relative mb-6 flex">

            <div className="w-16 text-right pr-4 text-sm font-semibold text-slate-500">
              {item.time}
            </div>

            <div
              className={`absolute left-[73px] top-2 h-4 w-4 rounded-full border-4 border-white ${
                item.active
                  ? "bg-teal-500"
                  : "bg-slate-300"
              }`}
            />

            <div
              className={`ml-8 flex-1 rounded-2xl bg-white p-4 shadow ${
                item.active
                  ? "border-l-4 border-teal-500"
                  : ""
              }`}
            >
              <h3
                className={`font-bold ${
                  item.active
                    ? "text-teal-600"
                    : "text-slate-800"
                }`}
              >
                {item.title}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {item.place}
              </p>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}