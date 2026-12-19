# -*- coding: utf-8 -*-
"""invest-mirror PWA 아이콘 생성 (PIL, 외곽선 없는 고대비 플랫 2D).

모티프: 토스 블루 바탕 위의 흰 손거울(원형 거울 + 손잡이)속에 상승 막대 차트.
"""
import os
from PIL import Image, ImageDraw

OUT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S = 1024  # 4x supersample, 512로 줄여서 저장


def rounded_rect(draw, box, radius, fill):
    draw.rounded_rectangle(box, radius=radius, fill=fill)


def make():
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    # 바탕: 토스 블루 라운드 스퀘어 (꽉 찬 색면, 외곽선 없음)
    rounded_rect(d, (0, 0, S, S), radius=228, fill=(49, 130, 246, 255))

    # 왼쪽 위 은은한 밝은 블루 원(장식 색면) — 경계선 없음
    d.ellipse((-190, -220, 560, 520), fill=(66, 144, 250, 255))

    cx, cy = 512, 430

    # 손잡이 (아래로 뻗은 둥근 막대)
    d.rounded_rectangle((cx - 64, cy + 250, cx + 64, 905), radius=64, fill=(255, 255, 255, 255))
    # 손잡이 안쪽 포인트 색면
    d.rounded_rectangle((cx - 28, cy + 300, cx + 28, 800), radius=28, fill=(49, 130, 246, 255))

    # 거울 테두리(흰 원) + 안쪽 유리(연한 하늘색)
    ring = 26
    d.ellipse((cx - 330, cy - 330, cx + 330, cy + 330), fill=(255, 255, 255, 255))
    d.ellipse((cx - 330 + ring + 18, cy - 330 + ring + 18, cx + 330 - ring - 18, cy + 330 - ring - 18),
              fill=(224, 239, 255, 255))

    # 거울 속 상승 막대 (플랫 2D, 둥근 사각형)
    base_y = cy + 190
    bars = [
        (cx - 190, base_y - 110, cx - 118, base_y, (49, 130, 246, 255)),
        (cx - 82, base_y - 180, cx - 10, base_y, (49, 130, 246, 255)),
        (cx + 26, base_y - 270, cx + 98, base_y, (49, 130, 246, 255)),
        (cx + 134, base_y - 390, cx + 206, base_y, (240, 68, 82, 255)),
    ]
    for b in bars:
        d.rounded_rectangle(b[:4], radius=22, fill=b[4])

    # 상승 화살표 (빨강, 꺾은선 대신 굵은 화살 머리)
    ax0, ay0 = cx + 42, cy - 118
    ax1, ay1 = cx + 196, cy - 262
    d.line((ax0, ay0, ax1, ay1), fill=(240, 68, 82, 255), width=34)
    d.ellipse((ax0 - 22, ay0 - 22, ax0 + 22, ay0 + 22), fill=(240, 68, 82, 255))
    # 화살 머리 삼각형
    d.polygon([(ax1 + 36, ay1 - 36), (ax1 + 40, ay1 + 44), (ax1 - 40, ay1 - 40)], fill=(240, 68, 82, 255))

    # 거울 유리 반짝임 (흰 점 2개, 테두리 없음)
    d.ellipse((cx - 250, cy - 270, cx - 176, cy - 196), fill=(255, 255, 255, 255))
    d.ellipse((cx - 160, cy - 300, cx - 126, cy - 266), fill=(255, 255, 255, 255))

    for size in (192, 512):
        res = img.resize((size, size), Image.LANCZOS)
        path = os.path.join(OUT, f"icon-{size}.png")
        res.save(path, "PNG", optimize=True)
        print("wrote", path, os.path.getsize(path), "bytes")


if __name__ == "__main__":
    make()
