export const mockApartmentData = {
    transactions: [
        { date: '2025.12.01', price: '4억 5,000만', floor: '12층', py: '84㎡' },
        { date: '2025.11.15', price: '4억 4,800만', floor: '8층', py: '84㎡' },
        { date: '2025.11.02', price: '4억 5,200만', floor: '15층', py: '84㎡' }
    ],
    currentPrice: '4억 5,000만',
    trend: {
        direction: 'up', // or 'down', 'flat'
        rate: '3.5%',
        period: '1년'
    },
    comparison: {
        diff: '+5%',
        text: '동일 평형 대비 상위 10% 선호 단지입니다.'
    }
};

export const mockCommercialData = {
    yield: '4.8%',
    risk: '보통', // or 'low', 'high'
    riskColor: 'orange', // green, orange, red
    priceRange: '5억 2,000만 ~ 5억 5,000만',
    summary: '일일 유동인구 약 12,000명, 3040 세대 비중이 높음.'
};
