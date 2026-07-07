export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 pb-28">

      {/* Header */}
      <header className="bg-white px-6 pt-10 pb-6 shadow-sm">
        <p className="text-sm text-slate-500">
          7月3日(木)
        </p>

        <h1 className="mt-1 text-3xl font-bold">
          今日のスケジュール
        </h1>

        <p className="mt-2 text-teal-600 font-semibold">
          おはようございます！
        </p>
      </header>

      <div className="p-5">

        {/* Current */}

        <section className="rounded-3xl bg-white p-6 shadow-md">

          <div className="flex justify-between">

            <p className="text-gray-500">
              現在の予定
            </p>

            <span className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
              進行中
            </span>

          </div>

          <h2 className="mt-4 text-3xl font-bold">
            Webプログラミング
          </h2>

          <p className="mt-2 text-slate-500">
            10:40〜12:10
          </p>

          <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-200">

            <div className="h-full w-2/3 rounded-full bg-teal-500"></div>

          </div>

          <p className="mt-3 text-sm font-semibold text-teal-600">
            残り45分
          </p>

        </section>

      </div>

    </main>
  );
}