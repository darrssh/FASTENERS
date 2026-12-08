from PIL import Image, ImageDraw
import os, shutil

SEL = {
 "washer":   ("DIN_125_stainless_flat_washer_isolated_white_background_prod", "00.jpg"),
 "truss":    ("truss_head_phillips_machine_screw_stainless_steel_isolated_w", "00.jpg"),
 "slot":     ("slotted_pan_head_machine_screw_stainless_steel_isolated_whit", "03.jpg"),
 "rivet":    ("rivet_nut_threaded_insert_stainless_steel_isolated_white_bac", "11.jpg"),
 "nyloc":    ("nylon_insert_lock_nut_nyloc_stainless_steel_isolated_white_b", "00.jpg"),
 "floating": ("anchor_nut_plate_floating_fixed_nutplate", "02.jpg"),
 "fixed":    ("fixed_anchor_nut_two_lug_self_locking_silver", "05.jpg"),
 "lhnut":    ("DIN_934_hex_nut_stainless_steel_isolated_white_background", "01.jpg"),
 "csk":      ("countersunk_socket_head_cap_screw_stainless_steel_isolated_w", "04.jpg"),
 "bearing":  ("spherical_plain_bearing_GE20ES_radial", "02.jpg"),
 "rod_male": ("spherical_plain_bearing_rod_end_isolated_white_background", "04.jpg"),
 "rod_female": ("rod_end_bearing_female_thread_isolated_white_background", "04.jpg"),
 "qt_bolt":  ("quarter_turn_fastener_stud_receptacle_panel_fastener", "03.jpg"),
 "qt_recep": ("quarter_turn_fastener_stud_receptacle_panel_fastener", "02.jpg"),
 "qt_ret":   ("quarter_turn_fastener_retainer_spring_clip", "11.jpg"),
}

os.makedirs("work/photos", exist_ok=True)
names = list(SEL)
cols, cell = 5, 340
rows = (len(names) + cols - 1) // cols
sh = Image.new("RGB", (cols * cell, rows * (cell + 22)), "white")
dr = ImageDraw.Draw(sh)
for i, k in enumerate(names):
    d, f = SEL[k]
    src = os.path.join("work/cand", d, f)
    im = Image.open(src).convert("RGB")
    shutil.copy(src, f"work/photos/{k}.jpg")
    im.thumbnail((cell - 10, cell - 10))
    x = (i % cols) * cell + (cell - im.width) // 2
    y = (i // cols) * (cell + 22) + (cell - im.height) // 2
    sh.paste(im, (x, y))
    dr.text(((i % cols) * cell + 4, (i // cols) * (cell + 22) + cell + 3), k, fill=(180, 0, 0))
sh.save("work/selected.png")
print("ok")
