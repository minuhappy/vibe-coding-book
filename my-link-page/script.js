// 프로필 정보 설정
const profileData = {
    image: 'image/hanbit_logo.jpg',
    name: '한빛미디어',
    bio: '사람을 잇고 지식과 경험을 엮어 세상을 바꾸는 디지털콘텐츠기업'
};

// 링크 목록 설정
const links = [
    {
        title: '홈페이지',
        url: 'https://www.hanbit.co.kr',
        icon: '🏠'
    },
    {
        title: '인스타그램',
        url: 'https://www.instagram.com/developer_recipe',
        icon: '📷'
    },
    {
        title: '유튜브',
        url: 'https://www.youtube.com/@HanbitMedia93',
        icon: '📺'
    },
    {
        title: '블로그',
        url: 'https://blog.hanbit.co.kr',
        icon: '✍️'
    },
    {
        title: '이메일',
        url: 'mailto:support@hanbit.co.kr',
        icon: '📧'
    }
];

// DOM 요소 가져오기
const profileImage = document.getElementById('profileImage');
const profileName = document.getElementById('profileName');
const profileBio = document.getElementById('profileBio');
const linksSection = document.getElementById('linksSection');

// 프로필 정보 설정
function setProfile() {
    profileImage.src = profileData.image;
    profileImage.alt = profileData.name;
    profileName.textContent = profileData.name;
    profileBio.textContent = profileData.bio;
}

// 링크 버튼 생성
function createLinkButton(link) {
    const button = document.createElement('a');
    button.href = link.url;
    button.target = '_blank';
    button.rel = 'noopener noreferrer';
    button.className = 'link-button';
    
    const span = document.createElement('span');
    span.textContent = `${link.icon} ${link.title}`;
    button.appendChild(span);
    
    // 클릭 이벤트 추가 (애니메이션 효과)
    button.addEventListener('click', function(e) {
        // 외부 링크는 기본 동작 허용
        if (link.url.startsWith('mailto:')) {
            return; // 이메일 링크는 기본 동작
        }
        // 링크 추적을 위한 로깅 (선택사항)
        console.log('Link clicked:', link.title);
    });
    
    return button;
}

// 링크 목록 렌더링
function renderLinks() {
    links.forEach(link => {
        const linkButton = createLinkButton(link);
        linksSection.appendChild(linkButton);
    });
}

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
    setProfile();
    renderLinks();
    
    // 프로필 이미지 로드 에러 처리
    profileImage.addEventListener('error', function() {
        this.src = 'https://via.placeholder.com/150/667eea/ffffff?text=Profile';
    });
});

// 스크롤 애니메이션 (선택사항)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 링크 버튼에 스크롤 애니메이션 적용
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const linkButtons = document.querySelectorAll('.link-button');
        linkButtons.forEach((button, index) => {
            button.style.opacity = '0';
            button.style.transform = 'translateY(20px)';
            button.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
            observer.observe(button);
        });
    }, 100);
});
