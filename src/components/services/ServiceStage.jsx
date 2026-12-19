import Icon from "@/components/common/Icon";

const Dots = () => (<span className="dots"><i /><i /><i /></span>);

/** Animated hero visual, one per service (CSS animations only, no images needed). */
export default function ServiceStage({ variant }) {
  switch (variant) {
    case "web":
      return (
        <div className="panel">
          <div className="panel-h"><strong>yourbusiness.com</strong><Dots /></div>
          <div className="vw">
            <div className="bl a" />
            <div className="row"><div className="bl" /><div className="bl" /><div className="bl" /></div>
            <div className="bl" />
          </div>
          <div className="cap2">Building, block by block</div>
        </div>
      );
    case "software":
      return (
        <div className="panel">
          <div className="panel-h"><strong>Workflow</strong><Dots /></div>
          <div className="vs">
            <div className="nd">Form<small>input</small></div><div className="ln2" />
            <div className="nd">API<small>logic</small></div><div className="ln2" />
            <div className="nd">Dashboard<small>output</small></div>
          </div>
          <div className="vs-code"><b>POST</b> /api/orders<br /><b>→</b> validate · save · notify<br /><b>←</b> 201 created</div>
        </div>
      );
    case "app":
      return (
        <div className="panel va">
          <div className="ph"><div className="sl"><i /><i /><i /><i /></div></div>
          <span className="tag t1">Push alert</span>
          <span className="tag t2">Android + iOS</span>
        </div>
      );
    case "seo":
      return (
        <div className="panel vk">
          <div className="q"><Icon name="search" size={16} /> best interior designer near me</div>
          <div className="rk r1 o1"><b>1</b>competitor-one.com</div>
          <div className="rk r2 o2"><b>2</b>competitor-two.com</div>
          <div className="rk r3 o3"><b>3</b>competitor-three.com</div>
          <div className="rk me"><b>1</b>yourbusiness.com</div>
        </div>
      );
    case "social":
      return (
        <div className="panel vf">
          {["p1", "p2", "p3"].map((c) => (<div className={`pc ${c}`} key={c}><i /><b /><b className="s" /></div>))}
          <span className="hr h1">♥</span><span className="hr h2">♥</span><span className="hr h3">♥</span>
        </div>
      );
    case "digital":
      return (
        <div className="panel vd">
          <span className="dt" /><span className="dt" /><span className="dt" /><span className="dt" />
          <div className="fn"><i>Ad views</i><i>Clicks</i><i>Enquiries</i><i>Sales</i></div>
        </div>
      );
    case "ai":
      return (
        <div className="panel vb">
          <div className="bb u1">What are your fees?</div>
          <div className="bb a1">Our plans start at ₹24,999. Want a quote?</div>
          <div className="bb u2">Yes, please</div>
          <div className="bb a2"><span className="typing"><i /><i /><i /></span></div>
          <div className="cap2">Replying in seconds, 24/7</div>
        </div>
      );
    default:
      return null;
  }
}
