// 미션 데이터 정의 및 상태 관리
const shadows = [
    { id: 'shadow-1', collected: false, name: '주체성의 그림자' },
    { id: 'shadow-2', collected: false, name: '저항의 그림자' },
    { id: 'shadow-3', collected: false, name: '침묵의 그림자' }
];

const missionDetails = {
    'shadow-1': {
        location: '삼성혈 입구',
        data: "탐라의 건국 신화와 독자적인 왕국으로서의 기록.\n이곳은 탐라의 시조인 삼신인(三神人)이 땅에서 솟아나온 곳으로, 제주 정신의 '주체성'을 상징합니다.",
        question: "삼신인이 만남을 이룬 곳을 뜻하는 이 공간의 이름은 무엇인가요?",
        answer: '삼성혈'
    },
    'shadow-2': {
        location: '해녀 항일운동 기념비 앞',
        data: "1930년대 해녀 항일운동 관련 신문 기사 기록.\n당시 해녀들은 일본의 착취와 부당한 어용조합의 수탈에 맞서 '저항의 정신'을 보여줬습니다. 이는 제주 여성들의 강인함을 상징합니다.",
        question: "1930년대 해녀들이 일본의 착취에 맞서 주도한 운동의 명칭은 무엇인가요? (띄어쓰기 없이)",
        answer: '해녀항일운동'
    },
    'shadow-3': {
        location: '4.3 평화공원 위령탑 주변',
        data: "4.3 사건 희생자 명단과 위령탑 비문.\n수만 명의 무고한 희생을 낳은 이 사건은 제주의 아픈 역사입니다. 이곳에서 '침묵의 그림자'를 수집하며 평화와 인권의 염원을 되새깁니다.",
        question: "4.3 사건이 우리에게 남긴 가장 큰 교훈이자 이 공원이 상징하는 제주의 염원 2가지를 키워드 하나로 합쳐서 적어보세요. (예: 인권평화)",
        answer: '평화인권'
    }
};

let currentMissionId = null;

const artifactDisplay = document.getElementById('artifact-display');
const viewArExhibitionButton = document.getElementById('view-ar-exhibition');
const modal = document.getElementById('mission-modal');
const quizAnswerInput = document.getElementById('quiz-answer');
const quizFeedback = document.getElementById('quiz-feedback');

/**
 * 그림자 수집 상태를 업데이트하고 UI에 반영합니다.
 */
function updateMissionStatus() {
    let allCollected = true;

    shadows.forEach(shadow => {
        const shadowElement = document.getElementById(shadow.id);
        const statusIndicator = shadowElement.querySelector('.status-indicator');

        if (shadow.collected) {
            statusIndicator.textContent = '수집 완료 ✅';
            statusIndicator.classList.remove('incomplete');
            statusIndicator.classList.add('complete');
        } else {
            statusIndicator.textContent = '미수집 ❌';
            statusIndicator.classList.remove('complete');
            statusIndicator.classList.add('incomplete');
            allCollected = false;
        }
    });

    if (allCollected) {
        completeArtifact();
    }
}

/**
 * 미션을 시작할 다음 그림자를 찾아 모달을 띄웁니다.
 * (실제 AR 앱에서는 GPS/지오펜싱으로 이 함수가 자동 호출됩니다.)
 */
function triggerNextMission() {
    const nextShadow = shadows.find(s => !s.collected);

    if (nextShadow) {
        currentMissionId = nextShadow.id;
        openModal(currentMissionId);
    } else {
        alert('모든 그림자를 이미 수집했습니다. 아티팩트가 완성되었습니다!');
    }
}

/**
 * 미션 모달을 열고 해당 미션의 데이터를 채웁니다.
 */
function openModal(shadowId) {
    const detail = missionDetails[shadowId];
    const shadowName = shadows.find(s => s.id === shadowId).name;

    document.getElementById('modal-title').textContent = `${shadowName} 수집 미션`;
    document.getElementById('modal-location').textContent = detail.location;
    document.getElementById('historical-data').textContent = detail.data;
    document.getElementById('mission-question').textContent = detail.question;

    quizAnswerInput.value = '';
    quizFeedback.textContent = '';
    modal.style.display = "block";
}

/**
 * 미션 모달을 닫습니다.
 */
function closeModal() {
    modal.style.display = "none";
    currentMissionId = null;
}

/**
 * 퀴즈 정답을 제출하고 확인합니다.
 */
function submitQuiz() {
    if (!currentMissionId) return;

    const detail = missionDetails[currentMissionId];
    const userAnswer = quizAnswerInput.value.trim().toLowerCase().replace(/\s/g, ''); // 띄어쓰기 제거 및 소문자 변환
    const correctAnswer = detail.answer.toLowerCase().replace(/\s/g, '');

    if (userAnswer === correctAnswer) {
        quizFeedback.textContent = '✅ 정답입니다! 역사적 그림자 수집에 성공했습니다!';
        quizFeedback.classList.remove('incorrect');
        quizFeedback.classList.add('correct');

        // 그림자 수집 완료 처리
        const shadowIndex = shadows.findIndex(s => s.id === currentMissionId);
        if (shadowIndex !== -1) {
            shadows[shadowIndex].collected = true;
        }
        
        // 2초 후 모달 닫고 상태 업데이트
        setTimeout(() => {
            closeModal();
            updateMissionStatus();
        }, 2000);

    } else {
        quizFeedback.textContent = '❌ 오답입니다. 현장 사료를 다시 학습하고 시도해 보세요.';
        quizFeedback.classList.remove('correct');
        quizFeedback.classList.add('incorrect');
    }
}

/**
 * 모든 그림자 수집 완료 시, 최종 아티팩트를 완성합니다.
 */
function completeArtifact() {
    artifactDisplay.innerHTML = `
        <div class="artifact-complete">
            <p>✨ 탐라의 주체성, 해녀의 저항, 4.3의 침묵이 하나로!</p>
            <p><strong>제주 불멸의 정신 아티팩트 완성!</strong></p>
            
        </div>
    `;
    viewArExhibitionButton.disabled = false;
    viewArExhibitionButton.style.backgroundColor = '#dc3545';
}

// 페이지 로드 시 초기 상태 설정
document.addEventListener('DOMContentLoaded', () => {
    updateMissionStatus();

    // 모달 외부 클릭 시 닫기
    window.onclick = function(event) {
        if (event.target == modal) {
            closeModal();
        }
    }
});