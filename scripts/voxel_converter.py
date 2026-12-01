from PIL import Image, ImageDraw

def positions_pixels(qrCode):
    pixelMap = []
    imgWidth, imgHeight = qrCode.size
    for y in range(imgHeight):
        for x in range(imgWidth):
            valR, valG, valB = qrCode.getpixel((x, y))
            pixelMap.append((valR, valG, valB))
    return pixelMap