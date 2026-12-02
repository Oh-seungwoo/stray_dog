/**
 * 국가동물보호정보시스템 구조동물 조회 API 중계 웹 앱 (Code.gs)
 * - CORS 차단 우회 및 API 인증키 보호 목적
 * - 10분 단위 캐싱(CacheService) 적용으로 로딩 속도 개선
 */
function doGet(e) {
  const SERVICE_KEY = "YOUR_DECODING_API_KEY"; // 공공데이터포털 일반 인증키(Decoding) 입력
  const CACHE_KEY = "adoptable_dogs_json_v1";
  const CACHE_SECONDS = 600; // 10분 캐싱

  const cache = CacheService.getScriptCache();
  const cachedData = cache.get(CACHE_KEY);

  // 캐시된 데이터가 있으면 즉시 반환
  if (cachedData) {
    return ContentService.createTextOutput(cachedData).setMimeType(
      ContentService.MimeType.JSON,
    );
  }

  // upkind=417000 (개), state=protect (보호중), numOfRows=12 (12마리 조회)
  const baseUrl =
    "https://apis.data.go.kr/1543061/abandonmentPublicSrvc/abandonmentPublic";
  const params = [
    "serviceKey=" + encodeURIComponent(SERVICE_KEY),
    "upkind=417000",
    "state=protect",
    "numOfRows=12",
    "pageNo=1",
    "_type=json",
  ];

  // 특정 지역(예: 대구광역시 upr_cd=6270000)만 조회하려면 아래 줄의 주석(//)을 제거하십시오.
  // params.push('upr_cd=6270000');

  const requestUrl = baseUrl + "?" + params.join("&");

  try {
    const response = UrlFetchApp.fetch(requestUrl, {
      muteHttpExceptions: true,
    });
    const statusCode = response.getResponseCode();
    const rawData = response.getContentText();

    if (statusCode === 200 && rawData) {
      // 응답 크기가 100KB 이하일 때만 캐시 저장 (Apps Script 캐시 제한)
      if (rawData.length < 100000) {
        cache.put(CACHE_KEY, rawData, CACHE_SECONDS);
      }
      return ContentService.createTextOutput(rawData).setMimeType(
        ContentService.MimeType.JSON,
      );
    }

    return ContentService.createTextOutput(
      JSON.stringify({ error: "API 응답 오류", status: statusCode }),
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ error: error.message }),
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
