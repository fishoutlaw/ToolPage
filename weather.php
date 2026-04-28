<?php
header("Content-Type: application/json; charset=utf-8");
header("Cache-Control: no-cache, must-revalidate");

$cityInput = isset($_GET['city']) ? $_GET['city'] : 'Seoul';
$city = urlencode(htmlspecialchars($cityInput));

// wttr.in에서 JSON 데이터 받기
$url = "https://wttr.in/{$city}?format=j1&lang=ko";
$json = @file_get_contents($url);

if (!$json) {
    echo json_encode(["error" => true, "msg" => "데이터 로드 실패"]);
    exit;
}

$data = json_decode($json, true);
//  현재 날씨 데이터 처리
$current = $data['current_condition'][0];
$todayDaily = $data['weather'][0];

$processedData = [
    "error" => false,
    "current" => [
        // "5" -> "5°C"
        "temp" => $current['temp_C'] . "°C", 
        "desc" => $current['lang_ko'][0]['value'], // "맑음", "비" 등
        "minmax" => "최고 {$todayDaily['maxtempC']}° / 최저 {$todayDaily['mintempC']}°"
    ],
    "forecast" => [] // 3일치 예보 담을 배열
];

$dayNames = ["오늘", "내일", "모레"];

for ($i = 0; $i < 3; $i++) {
    $dayData = $data['weather'][$i];
    $dayDesc = $dayData['hourly'][4]['lang_ko'][0]['value'];
    
    // 배열에 넣기
    $processedData['forecast'][] = [
        "dayName" => $dayNames[$i], 
        "desc"    => $dayDesc,      
        "temp"    => "{$dayData['maxtempC']}° / {$dayData['mintempC']}°" 
    ];
}
// 완성된 데이터 전송
echo json_encode($processedData);
?>