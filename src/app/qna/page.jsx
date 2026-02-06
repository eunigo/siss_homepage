"use client";

import { useEffect } from "react";
import "./qna.css";

export default function QnAPage() {
  useEffect(() => {
    const items = document.querySelectorAll(".qnaItem");

    items.forEach(item => {
      item.addEventListener("toggle", () => {
        if (item.open) {
          item.classList.add("opened");
        } else {
          item.classList.remove("opened");
        }
      });
    });
  }, []);

  return (
      <main className="qnaPage">
          <section className="qnaWrap">
            <h1 className="qnaTitle">
              <span className="highlight">QnA</span>

            </h1>

            <div className="qnaStack">
              {/* qna 1 */}
              <details className="qnaItem">
                <summary className="qnaQ">
                  <span className="qnaQMark">Q</span>
                  <span className="qnaQuestion">해킹 관련 지식이 없어도 가입이 가능한가요?</span>
                  <img src="/imgs/arrow.svg" alt="arrowdown" className="qnaChevron" />
                </summary>

                <div className="qnaA">
                  <span className="qnaAnswer">
                    네, 가능합니다.<br />
                    SISS에서는 시스템 해킹·웹 해킹을 위한 기초 스터디를 함께 진행하고 있어,<br />
                    사전 지식이 없더라도 보안에 대한 관심과 학습 의지가 있는 분이라면 누구나 환영합니다.
                  </span>
                </div>
              </details>

              {/* qna 2 */}
              <details className="qnaItem">
                <summary className="qnaQ">
                  <span className="qnaQMark">Q</span>
                  <span className="qnaQuestion">지원 대상은 어떻게 되나요?</span>
                  <img src="/imgs/arrow.svg" alt="arrowdown" className="qnaChevron" />
                </summary>

                <div className="qnaA">
                  <span className="qnaAnswer">
                    SISS는 소프트웨어학부 소속 학회로,<br />
                    소프트웨어학부 본전공생 및 복수전공생이 지원 가능합니다.<br />
                    또한 올해부터 지원 자격을 확대하여 인공지능공학부 본전공생도 모집할 예정입니다.
                  </span>
                </div>
              </details>

              {/* qna 3 */}
              <details className="qnaItem">
                <summary className="qnaQ">
                  <span className="qnaQMark">Q</span>
                  <span className="qnaQuestion">가입 절차는 어떻게 되나요?</span>
                  <img src="/imgs/arrow.svg" alt="arrowdown" className="qnaChevron" />
                </summary>

                <div className="qnaA">
                  <span className="qnaAnswer">
                    가입 절차는 다음과 같습니다.<br />
                    1️⃣ 지원서 제출<br />
                    2️⃣ 면접 진행<br />
                    위 절차를 통해 최종 선발이 이루어집니다.
                  </span>
                </div>
              </details>

              {/* qna 4 */}
              <details className="qnaItem">
                <summary className="qnaQ">
                  <span className="qnaQMark">Q</span>
                  <span className="qnaQuestion">.5기는 무엇이며, 언제 모집하나요?</span>
                  <img src="/imgs/arrow.svg" alt="arrowdown" className="qnaChevron" />
                </summary>

                <div className="qnaA">
                  <span className="qnaAnswer">
                    .5기는 12월경 모집하며, 보통 2학년 이상을 대상으로 선발합니다.<br /><br />
                    겨울방학 동안 기존 정규 기수가 학습한 내용을 바탕으로<br />
                    시스템 해킹·웹 해킹 중심의 집중 스터디를 진행합니다.<br />
                    <br />
                    .5기는 리눅스 기초 스터디를 별도로 진행하지 않기 때문에,<br />
                    저학년 분들께서는 정규 신입 기수로 지원하시는 것을 권장드립니다.<br /><br />
                    또한 수료를 위해서는 1년 이상 활동이 필수입니다.
                  </span>
                </div>
              </details>

              {/* qna 5 */}
              <details className="qnaItem">
                <summary className="qnaQ">
                  <span className="qnaQMark">Q</span>
                  <span className="qnaQuestion">휴학생도 지원 가능한가요?</span>
                  <img src="/imgs/arrow.svg" alt="arrowdown" className="qnaChevron" />
                </summary>

                <div className="qnaA">
                  <span className="qnaAnswer">
                    네, 가능합니다.<br />
                    정규 기수의 경우 최소 2년 이상 활동이 가능하다면 휴학생도 지원할 수 있습니다.
                  </span>
                </div>
              </details>

              {/* qna 6 */}
              <details className="qnaItem">
                <summary className="qnaQ">
                  <span className="qnaQMark">Q</span>
                  <span className="qnaQuestion">회비는 얼마인가요?</span>
                  <img src="/imgs/arrow.svg" alt="arrowdown" className="qnaChevron" />
                </summary>

                <div className="qnaA">
                  <span className="qnaAnswer">회비는 4만 원입니다.</span>
                </div>
              </details>

              {/* qna 7 */}
              <details className="qnaItem">
                <summary className="qnaQ">
                  <span className="qnaQMark">Q</span>
                  <span className="qnaQuestion">수료생도 지원이 가능한가요?</span>
                  <img src="/imgs/arrow.svg" alt="arrowdown" className="qnaChevron" />
                </summary>

                <div className="qnaA">
                  <span className="qnaAnswer">
                    아쉽게도 수료생의 경우 학회 활동 확인서 발급이 어려워 지원이 불가능합니다.
                  </span>
                </div>
              </details>
            </div>
          </section>
        </main>);
}


