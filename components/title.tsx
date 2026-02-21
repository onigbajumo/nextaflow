interface TitleProps {
  text?: string;
}
export default function Title({ text }: TitleProps) {
  return (
    <div className="inline-block bg-[var(--primary)] text-gray-900 px-4 py-1 rounded-full text-[15px] font-[500] mb-6 uppercase">
      {text}
    </div>
  );
}
