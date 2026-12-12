import { Link } from "react-router-dom";
import Header from "../components/Header";

export default function ReturnsPage() {
  return (
    <>
      <Header />
      <main className="page info-page">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / Returns
        </nav>

        <div className="info-layout">
          {/* Ліва колонка з навігацією */}
          <aside className="info-sidebar">
            <Link to="/delivery">Delivery</Link>
            <Link to="/returns" className="active">Returns</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/contact">Contact</Link>
          </aside>

          {/* Права колонка з контентом */}
          <div className="info-content">
            <h1 className="info-title">Returns</h1>

            <div className="info-block">
              <h2 className="info-subtitle">Return Unworn Items</h2>
              <p>14 days to return unworn items with tags attached.</p>
            </div>

            <div className="info-block">
              <h2 className="info-subtitle">How to Return</h2>
              <div className="return-steps">
                <div className="return-step">
                  <h3>1. Contact us</h3>
                  <p>Write to us with your order number.</p>
                </div>
                <div className="return-step">
                  <h3>2. Pack the item</h3>
                  <p>Unworn with tags attached.</p>
                </div>
                <div className="return-step">
                  <h3>3. Send it back</h3>
                  <p>Ship it to the address we send you.</p>
                </div>
              </div>
            </div>

            <div className="info-block">
              <h2 className="info-subtitle">Refund</h2>
              <p>Refunds goes to the original payment method within 5-7 days after we receive the parcel.</p>
            </div>

            <div className="info-block">
              <h2 className="info-subtitle">Non-returnable</h2>
              <p>Accessories worn on the body (e.g. earrings), sale items marked final.</p>
            </div>

            <div className="info-block">
              <h2 className="info-subtitle">Return Shipping</h2>
              <p>Return shipping is paid by the customer.</p>
            </div>

            <a href="mailto:info@euphoria.com" className="btn start-return-btn">Start a return</a>
          </div>
        </div>
      </main>
    </>
  );
}