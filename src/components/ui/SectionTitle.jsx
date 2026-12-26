/** align: 'left' | 'center'. `underline` desenha a linha decorativa. */
export default function SectionTitle({ id, children, align = 'left', underline = false, as: Tag = 'h2' }) {
  return (
    <Tag id={id} className={`section-title section-title--${align}${underline ? ' section-title--line' : ''}`}>
      {children}
    </Tag>
  );
}
