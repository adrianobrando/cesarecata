export default function TitleText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\s+)/).map((part, index) =>
        /^[^\s-]{1,4}-[^\s-]{1,4}$/.test(part)
          ? <span key={index} className="whitespace-nowrap">{part}</span>
          : part,
      )}
    </>
  );
}
