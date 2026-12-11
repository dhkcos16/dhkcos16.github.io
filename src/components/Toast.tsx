type Props = { message: string }

/** 화면 하단 알림. 항상 렌더링해 스크린 리더가 변경을 읽게 합니다. */
export default function Toast({ message }: Props) {
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-5">
      {message && (
        <p className="rounded-full bg-gray-900 px-5 py-3 text-[15px] font-medium text-white shadow-lg dark:bg-slate-50 dark:text-slate-950">{message}</p>
      )}
    </div>
  )
}
