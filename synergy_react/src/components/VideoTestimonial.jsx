import React, { useEffect, useState } from "react";
import axios from "axios";

const VIDEO_API =
  `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Videotestimonial/api_video_testimonials`;

// Turns a YouTube watch / short / embed link into an embeddable URL
const toEmbedUrl = (url = "") => {
  let id = "";
  if (url.includes("watch?v=")) id = url.split("watch?v=")[1].split("&")[0];
  else if (url.includes("youtu.be/")) id = url.split("youtu.be/")[1].split("?")[0];
  else if (url.includes("/embed/")) id = url.split("/embed/")[1].split("?")[0];
  else if (url.includes("/shorts/")) id = url.split("/shorts/")[1].split("?")[0];
  return id ? `https://www.youtube.com/embed/${id}?autoplay=1` : url;
};

/**
 * Home page "Patient Testimonials" - shows VIDEO testimonials (instead of the old text slider).
 * The admin panel keeps the newest video at sequence 1, so ordering by sequence puts it first.
 */
const VideoTestimonial = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState(null);

  useEffect(() => {
    axios
      .get(VIDEO_API)
      .then((res) => {
        if (res.data.status === "success") {
          const list = [...res.data.data].sort(
            (a, b) => Number(a.sequence_no) - Number(b.sequence_no) || Number(b.id) - Number(a.id)
          );
          setVideos(list);
        }
      })
      .catch((err) => console.error("Video testimonial API error:", err))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (loading || !videos.length) return null;

  return (
    <section className="vt-section">
      <style>{`
        .vt-section { max-width: 1400px; margin: 0 auto; padding: 70px 20px; }
        /* same look as the "Latest Blog and News" heading on the home page */
        .vt-head { text-align: center; margin-bottom: 40px; position: relative; margin-top: 50px; }
        .vt-head h6 { color: #0d6efd; font-weight: 600; text-transform: uppercase; margin: 0 auto 10px; display: inline-block; font-size: 1rem; }
        .vt-head h2 { font-size: 36px; font-weight: 700; line-height: 1.3; margin: 0; color: rgb(22, 111, 161); }
        .vt-head .vt-underline { width: 60px; height: 4px; background: linear-gradient(90deg, #00A5A5, #0077FF); margin: 14px auto 0; border-radius: 10px; }
        .vt-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        .vt-card { position: relative; border-radius: 16px; overflow: hidden; cursor: pointer; background: #000;
                   box-shadow: 0 8px 24px rgba(0,0,0,.15); border: 0; padding: 0; text-align: left; }
        .vt-card img { width: 100%; aspect-ratio: 16/10; object-fit: cover; display: block; opacity: .9; transition: .4s; }
        .vt-card:hover img { transform: scale(1.05); opacity: 1; }
        .vt-play { position: absolute; top: 50%; left: 50%; width: 64px; height: 64px; margin: -32px 0 0 -32px; border-radius: 50%;
                   background: rgba(255,255,255,.92); display: flex; align-items: center; justify-content: center; }
        .vt-play svg { width: 28px; height: 28px; fill: #064972; margin-left: 3px; }
        .vt-name { position: absolute; left: 0; right: 0; bottom: 0; padding: 30px 16px 14px; color: #fff; font-weight: 700;
                   background: linear-gradient(to top, rgba(0,0,0,.8), transparent); }
        .vt-more { text-align: center; margin-top: 30px; }
        .vt-more a { display: inline-block; padding: 10px 28px; border-radius: 50px; color: #fff; text-decoration: none; font-weight: 600;
                     background: #14A2A3; border: 2px solid #14A2A3; transition: .3s; }
        .vt-more a:hover { background: #fff; color: #14A2A3; }
        .vt-modal { position: fixed; inset: 0; background: rgba(0,0,0,.85); z-index: 99999; display: flex; align-items: center; justify-content: center; padding: 20px; }
        .vt-modal-box { position: relative; width: min(960px, 100%); aspect-ratio: 16/9; background: #000; }
        .vt-modal-box iframe { width: 100%; height: 100%; border: 0; }
        .vt-close { position: absolute; top: -42px; right: 0; background: none; border: 0; color: #fff; font-size: 34px; cursor: pointer; line-height: 1; }
        @media (max-width: 991px) { .vt-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 575px) { .vt-grid { grid-template-columns: 1fr; } }
        @media (max-width: 768px) { .vt-head h2 { font-size: 24px; } }
      `}</style>

      <div className="vt-head">
        <h6>Testimonials</h6>
        <h2>What Our Patients Say</h2>
        <div className="vt-underline"></div>
      </div>

      <div className="vt-grid">
        {videos.slice(0, 6).map((v) => (
          <button type="button" key={v.id} className="vt-card" onClick={() => setActive(v)} aria-label={`Play video testimonial by ${v.patient_name}`}>
            <img src={v.image_url} alt={v.patient_name} />
            <span className="vt-play">
              <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
            </span>
            <span className="vt-name">{v.patient_name}</span>
          </button>
        ))}
      </div>

      <div className="vt-more">
        <a href="/patient-testimonials">View all testimonials</a>
      </div>

      {active && (
        <div className="vt-modal" onClick={() => setActive(null)} role="dialog" aria-modal="true">
          <div className="vt-modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="vt-close" onClick={() => setActive(null)} aria-label="Close video">&times;</button>
            <iframe
              src={toEmbedUrl(active.video_url)}
              title={active.patient_name}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default VideoTestimonial;
