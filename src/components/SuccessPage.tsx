const HAPPY_CAT = '/cat_happy.gif';

interface SuccessPageProps {
  onBook: () => void;
}

export default function SuccessPage({ onBook }: SuccessPageProps) {
  return (
    <div className="card fade-in">
      <img src={HAPPY_CAT} alt="Happy cat" className="cat-image" />

      <h1>YAY! YOU MADE JESSE HAPPY 🎉</h1>
      <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>
        I'm so excited! Let's pick a time.
      </p>

      <button className="btn-primary" onClick={onBook}>
        Book Date
      </button>
    </div>
  );
}
