import logo from "../../assets/logo-churrasgril-440.webp";

// Visible only when the early head script opts in. Without JS this stays hidden.
export function BrandIntro() {
  return (
    <div className="brand-intro" aria-hidden="true">
      <div className="brand-intro__halo" />
      <svg className="brand-intro__blueprint" viewBox="0 0 800 440" fill="none">
        <path d="M84 152V66h156m320 0h156v86M84 288v86h156m320 0h156v-86" />
        <path d="M54 220h80m532 0h80M400 28v44m0 296v44" />
        <path d="M106 152V88h134m320 0h134v64M106 288v64h134m320 0h134v-64" />
      </svg>
      <div className="brand-intro__content">
        <svg className="brand-intro__grill" viewBox="0 0 240 136" fill="none">
          <defs>
            <linearGradient
              id="intro-steel"
              x1="54"
              y1="52"
              x2="186"
              y2="110"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#e0d6cb" stopOpacity=".22" />
              <stop offset=".48" stopColor="#a29487" stopOpacity=".04" />
              <stop offset="1" stopColor="#e0d6cb" stopOpacity=".16" />
            </linearGradient>
          </defs>
          <g className="brand-intro__metal">
            <path className="brand-intro__body" d="M54 52h132v58H54z" fill="url(#intro-steel)" />
            <path d="M54 52l18-18h96l18 18M68 110l-7 14m111-14 7 14M64 100h112" />
            <path
              className="brand-intro__slats"
              d="M72 43h96M66 48h108M78 34l-9 18m27-18-5 18m23-18-1 18m19-18 3 18m15-18 7 18"
            />
            <path className="brand-intro__edge" d="M54 52h132M80 64h80" />
          </g>
          <g className="brand-intro__heat">
            <path d="M98 27c-12-10 10-12 0-24" />
            <path d="M120 27c-12-10 10-12 0-24" />
            <path d="M142 27c-12-10 10-12 0-24" />
          </g>
          <g className="brand-intro__sparks">
            <circle cx="76" cy="28" r="1.5" />
            <circle cx="156" cy="18" r="1.3" />
            <circle cx="90" cy="8" r="1" />
            <circle cx="167" cy="33" r="1" />
          </g>
        </svg>
        <div className="brand-intro__logo">
          <img src={logo} alt="" width="440" height="148" fetchPriority="high" />
        </div>
        <p>
          <span>Inox que</span> <span>encaixa.</span>
        </p>
      </div>
    </div>
  );
}
