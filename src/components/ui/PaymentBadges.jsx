const BADGES = {
  pix: <span className="pay pay--pix" aria-label="PIX"><i /> pix</span>,
  mastercard: (
    <span className="pay pay--mc" aria-label="Mastercard"><i className="mc-r" /><i className="mc-y" /></span>
  ),
  visa: <span className="pay pay--visa" aria-label="Visa">VISA</span>,
  elo: <span className="pay pay--elo" aria-label="Elo">elo</span>,
};

export default function PaymentBadges({ methods }) {
  return <div className="payments">{methods.map((m) => <span key={m}>{BADGES[m]}</span>)}</div>;
}
