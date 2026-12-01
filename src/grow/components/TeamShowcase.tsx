import { ArrowDown } from 'lucide-react'
import { teamScenes } from '../data/gallery'
import { growAsset } from '../assets'
import Section from './Section'

export default function TeamShowcase() {
  return (
    <Section
      id="team"
      label="GROW RESEARCH TEAM"
      title="The people behind GROW"
      description="Meet the team behind the weather station and forecasting dashboard."
    >
      <div className="grow-team-portrait">
        <div className="grow-team-frame">
          {teamScenes.map((scene) => (
            <figure
              className={'grow-team-photo grow-team-photo--' + scene.shape}
              key={scene.file}
            >
              <img
                src={growAsset('photos/' + scene.file)}
                alt={scene.alt}
                width={scene.width}
                height={scene.height}
                loading="lazy"
              />

              <figcaption>
                {scene.members.map((member) => (
                  <span
                    className="grow-team-name"
                    key={member.name}
                    style={{ left: member.x + '%', top: member.y + '%' }}
                  >
                    <b>{member.name}</b>
                    <ArrowDown aria-hidden="true" />
                  </span>
                ))}
              </figcaption>
            </figure>
          ))}

          <div className="grow-team-wordmark" aria-hidden="true">
            GR<span>O</span>W
          </div>
        </div>
      </div>

      <style>{`
        .grow-team-portrait {
          overflow: hidden;
          border-radius: 24px;
          background: radial-gradient(ellipse at 48% 40%, #397b67, #183f34 60%, #0b241e);
        }

        .grow-team-frame {
          position: relative;
          isolation: isolate;
          width: min(100%, 1120px);
          aspect-ratio: 2.15;
          margin-inline: auto;
          container-type: inline-size;
        }

        .grow-team-photo {
          position: absolute;
          margin: 0;
        }

     .grow-team-photo--group {
  top: 12%;
  left: 0;
  width: 53%;
  z-index: 3;
}

.grow-team-photo--pair {
  top: 16%;
  left: 49%;
  width: 35%;
  z-index: 2;
}

.grow-team-photo--solo {
  top: 18%;
  right: 0;
  width: 18%;
  z-index: 3;
}

        .grow-team-photo img {
          display: block;
          width: 100%;
          height: auto;
        }

        .grow-team-photo figcaption {
          position: absolute;
          inset: 0;
          padding: 0;
        }

        .grow-team-name {
          position: absolute;
          display: grid;
          justify-items: center;
          transform: translate(-50%, calc(-100% - 2px));
          color: white;
          line-height: 1;
          white-space: nowrap;
        }

        .grow-team-name b {
          background: #102c24;
          padding: .35em .52em;
          border: 1px solid #ffffff45;
          border-radius: 5px;
          font-size: clamp(9px, 1.25cqw, 15px);
        }

        .grow-team-name svg {
          width: clamp(8px, 1.3cqw, 14px);
          height: clamp(8px, 1.3cqw, 14px);
        }

        .grow-team-wordmark {
          position: absolute;
          z-index: 4;
          inset: auto 0 0;
          padding: .18em .06em .025em;
          background: linear-gradient(transparent, #0b241eb3 35%, #0b241e);
          color: #fff;
          font-family: 'Bricolage Grotesque Variable', Arial, sans-serif;
          font-size: 24cqw;
          font-weight: 900;
          letter-spacing: -.075em;
          line-height: .83;
          text-align: center;
          pointer-events: none;
        }

        .grow-team-wordmark span {
          color: #ff5100;
        }

        @media (max-width: 540px) {
          .grow-team-frame {
            aspect-ratio: 1.9;
          }

          .grow-team-photo--solo {
            top: 23%;
          }

          .grow-team-photo--group {
            top: 19%;
          }

          .grow-team-photo--pair {
            top: 21%;
          }
        }
.grow-team-portrait {
  background: transparent;
  border: 0;
  border-radius: 0;
  box-shadow: none;
}

.grow-team-name {
  color: var(--text);
}

.grow-team-name b {
  color: var(--text);
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 6px;
  box-shadow: 0 2px 7px #00000012;
}

.grow-team-name svg {
  margin-top: 3px;
}

.grow-team-wordmark {
  background: linear-gradient(
    to bottom,
    transparent 0%,
    color-mix(in srgb, var(--page) 65%, transparent) 56%,
    var(--page) 90%
  );
  color: #fff;
  text-shadow: 0 2px 12px #00000045;
}

.grow-team-wordmark span {
  color: #ff5100;
}


      `}</style>
    </Section>
  )
}
