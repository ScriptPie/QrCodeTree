import qrcode
import voxel_converter

adress = "https://avatars.mds.yandex.net/i?id=5d0a8037d54749d36fceb7e596321cbb_l-4900601-images-thumbs&n=13"

img = qrcode.make(adress)

img.save("img.png")
img = img.convert("RGB")

if __name__ == "__main__":
    print(voxel_converter.positions_pixels(img))