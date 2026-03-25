// 게임의 핵심 데이터 타입들을 정의하는 파일
// 타일과 국가
export type NationId = 'wei' | 'shu' | 'wu' | 'neutral';

export type Tile = {
    id: string;
    q: number; // axial 좌표
    r: number;
    owner: NationId;
    soldiers: number;
};