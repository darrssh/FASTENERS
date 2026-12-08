# -*- coding: utf-8 -*-
"""Content model for the 48 catalogue pages missing from the source PDF.
All technical values come from the workbook; dimensional values only where a
published standard exists (DIN 125, DIN 934, DIN 985, JIS B1111, LN 9136).
"""

DIM = {
    "M2": dict(pitch=0.4, s=4.0, m=1.6, d1=2.2, d2=5.0, sw=0.3),
    "M3": dict(pitch=0.5, s=5.5, m=2.4, d1=3.2, d2=7.0, sw=0.5),
    "M4": dict(pitch=0.7, s=7.0, m=3.2, d1=4.3, d2=9.0, sw=0.8),
    "M6": dict(pitch=1.0, s=10.0, m=5.0, d1=6.4, d2=12.0, sw=1.6),
    "M8": dict(pitch=1.25, s=13.0, m=6.5, d1=8.4, d2=16.0, sw=1.6),
}
NYLOC_M = {"M4": 5.0, "M6": 6.0, "M8": 8.0}

NOTE_TEXT = ("Dimensions are nominal reference values. Confirm the standard, tolerance, "
             "material grade, and surface finish with the manufacturer before production use.")


def fnum(v):
    return f"{v:.1f}"


def washer(m):
    d = DIM[m]
    return dict(
        key=f"washer-{m.lower()}",
        template="screw",
        family="washer",
        title=f"Standard {m} Plain Washer",
        subtitle="Metric Plain Washer (DIN 125)",
        photo="washer",
        dims=dict(kind="washer", m=m, d1=d["d1"], d2=d["d2"], s=d["sw"]),
        desc=("A Standard {} plain washer is a flat, circular metal disc with a central hole, "
              "used under a nut or bolt head to spread the clamping load and protect the mating "
              "surface. It conforms to DIN 125 and is manufactured from A4 stainless steel.").format(m),
        body=[
            ("A Standard {} Plain Washer is a flat, circular washer with a central clearance hole, "
             "designed to spread the clamping load of a bolt or nut over a larger area. It has an "
             "inner diameter of {} mm, an outer diameter of {} mm and a thickness of {} mm, and is "
             "manufactured to DIN 125.").format(m, fnum(d["d1"]), fnum(d["d2"]), fnum(d["sw"])),
            ("It protects the mating surface from damage, reduces the risk of loosening and provides "
             "a smooth bearing face for tightened fasteners in mechanical assemblies, enclosures and "
             "precision equipment."),
        ],
        specs=[
            ("Standard", "DIN 125"),
            ("Thread size", m),
            ("Inner dia. (d1)", f"{fnum(d['d1'])} mm"),
            ("Outer dia. (d2)", f"{fnum(d['d2'])} mm"),
            ("Thickness (s)", f"{fnum(d['sw'])} mm"),
            ("Type", "Plain washer"),
            ("Material", "A4 stainless steel"),
            ("Finish", "As specified"),
        ],
        uses=["Distributing bolt and nut load", "Protecting soft or painted surfaces",
              "Electrical and electronic assemblies", "Robotics and precision mechanisms",
              "General mechanical assemblies"],
    )


def phillips(m, length, drive):
    d = DIM[m]
    truss = drive == "truss"
    drive_name = "Phillips cross recess" if truss else "Single slot"
    label = "Phillips Truss Head Screw" if truss else "Phillips Slot Head Screw"
    htype = "Truss (mushroom)" if truss else "Mushroom (slotted)"
    desc = (
        ("A Standard {}\u00d7{} {} is a metric machine screw with a wide, low-profile mushroom head and "
         "a Phillips cross recess. The large bearing area spreads clamping force across panels and "
         "thin components.").format(m, length, label)
        if truss else
        ("A Standard {}\u00d7{} {} is a metric machine screw with a wide, low-profile mushroom head and "
         "a single slotted drive. The broad head spreads clamping force across panels and thin "
         "components.").format(m, length, label)
    )
    return dict(
        key=f"{'truss' if truss else 'slot'}-{m.lower()}x{length}",
        template="screw",
        family="truss" if truss else "slot",
        title=f"Standard {m}\u00d7{length} {label}",
        subtitle="Metric Mushroom Head Machine Screw (JIS B1111)",
        photo="truss" if truss else "slot",
        dims=dict(kind="pan", m=m, length=length, pitch=d["pitch"], slot=not truss),
        desc=desc,
        body=[
            ("A Standard {}×{} {} is a metric threaded fastener with a wide, low-profile mushroom "
             "head and a {}. It has a nominal thread diameter of {} mm and a length of {} mm, "
             "measured from the underside of the head to the tip.").format(
                m, length, label,
                "Phillips cross recess" if truss else "single slotted drive",
                m[1:], length),
            ("The broad truss head distributes the clamping load over a larger area, making it "
             "suitable for sheet-metal panels, plastic housings, brackets and general assemblies "
             "where a neat, low-profile finish is required." if truss else
             "The wide mushroom head distributes the clamping load over a larger area, making it "
             "suitable for sheet-metal panels, plastic housings, trim and general assemblies where "
             "a single-slot drive is preferred."),
        ],
        specs=[
            ("Standard", "JIS B1111"),
            ("Thread size", f"{m} ({m[1:]}.0 mm)"),
            ("Length (L)", f"{length} mm (under-head)"),
            ("Thread pitch", f"{fnum(d['pitch'])} mm (coarse)"),
            ("Head type", htype),
            ("Drive", drive_name),
            ("Material", "A2 stainless steel"),
            ("Finish", "As specified"),
        ],
        uses=["Sheet-metal and panel assemblies", "Plastic and electronic enclosures",
              "Brackets and mounting plates", "Appliances and light machinery",
              "General assembly work"],
    )


def rivet(m):
    return dict(
        key=f"rivet-{m.lower()}",
        template="callout",
        family="rivet",
        title=f"Standard {m} Threaded Rivet",
        subtitle="Metric Threaded Rivet (Blind Rivet Nut)",
        photo="rivet",
        callout=(f"{m} internal thread", "threaded insert"),
        dims=None,
        desc=("A Standard {} threaded rivet is a blind-installed threaded insert that provides "
              "strong, reusable metal threads in thin sheet material. It is set from one side with "
              "a rivet nut tool, leaving a flush or low-profile finish.").format(m),
        body=[
            ("A Standard {} Threaded Rivet is a one-piece, blind-installed threaded insert used to "
             "add strong machine threads to thin sheet metal, composites and plastics. It is "
             "inserted into a drilled hole and compressed from one side, clamping the sheet between "
             "the rivet head and the collapsed body.").format(m),
            ("The resulting {} internal thread accepts standard machine screws and can be assembled "
             "and disassembled repeatedly without damaging the parent material, making it ideal for "
             "enclosures, panels and serviceable assemblies.").format(m),
        ],
        specs=[
            ("Standard", "As specified"),
            ("Thread size", m),
            ("Type", "Threaded rivet (blind)"),
            ("Installation", "One side / blind"),
            ("Grip range", "As specified"),
            ("Material", "As specified"),
            ("Finish", "As specified"),
        ],
        uses=["Thin sheet-metal assemblies", "Enclosures and covers",
              "Automotive and appliance panels", "Modular frames and profiles",
              "Serviceable bolted joints"],
    )


def lhnut(m):
    d = DIM[m]
    return dict(
        key=f"lhnut-{m.lower()}",
        template="nut",
        family="lhnut",
        title=f"Standard {m} Left-Hand Thread Nut",
        subtitle="Metric Hex Nut, Left-Hand Thread (DIN 934)",
        photo="lhnut",
        callout=(f"{m} × {fnum(d['pitch'])} LH", "left-hand thread"),
        dims=dict(kind="nut", m=m, s=d["s"], th=d["m"]),
        desc=("A Standard {} left-hand thread hex nut is a six-sided nut with a left-hand internal "
              "thread. It is used where normal rotation would loosen a conventional right-hand "
              "fastener, such as rotating shafts and adjusting linkages.").format(m),
        body=[
            ("A Standard {} Left-Hand Thread Hex Nut is a metric, six-sided threaded fastener with "
             "a left-hand internal thread, designed to mate with a left-hand threaded screw or "
             "stud. It has an across-flats dimension of {} mm and a thickness of {} mm, and is "
             "manufactured to DIN 934.").format(m, fnum(d["s"]), fnum(d["m"])),
            ("The left-hand thread tightens in the opposite direction to a standard nut, providing "
             "a self-tightening effect on rotating or adjusting components and preventing "
             "accidental loosening in dynamic assemblies."),
        ],
        specs=[
            ("Standard", "DIN 934"),
            ("Thread size", f"{m} ({m[1:]}.0 mm)"),
            ("Thread pitch", f"{fnum(d['pitch'])} mm (left-hand)"),
            ("Across flats (s)", f"{fnum(d['s'])} mm"),
            ("Thickness (m)", f"{fnum(d['m'])} mm"),
            ("Type", "Hex nut (LH thread)"),
            ("Material", "A4 stainless steel"),
            ("Finish", "As specified"),
        ],
        uses=["Rotating shafts and spindles", "Adjusting and tensioning linkages",
              "Directional locking assemblies", "Repair and replacement applications",
              "General mechanical assemblies"],
    )


def nyloc(m):
    d = DIM[m]
    th = NYLOC_M[m]
    return dict(
        key=f"nyloc-{m.lower()}",
        template="nut",
        family="nyloc",
        title=f"Standard {m} Nyloc Lock Nut",
        subtitle="Metric Nylon Insert Lock Nut (DIN 985)",
        photo="nyloc",
        callout=(f"{m} × {fnum(d['pitch'])}", "nylon insert lock"),
        dims=dict(kind="nyloc", m=m, s=d["s"], th=th),
        desc=("A Standard {} Nyloc lock nut is a hex nut with a nylon collar in its upper section. "
              "The nylon grips the screw thread and creates friction that resists loosening under "
              "vibration, without the need for a separate washer.").format(m),
        body=[
            ("A Standard {} Nyloc Lock Nut is a metric, six-sided nut with a captive nylon insert "
             "at the top. The insert is slightly smaller than the thread and deforms as the screw "
             "engages, producing a reliable prevailing-torque lock. It has an across-flats dimension "
             "of {} mm and is {} mm thick, to DIN 985.").format(m, fnum(d["s"]), fnum(th)),
            ("The nylon collar seals the thread against moisture and prevents the nut from backing "
             "off under vibration, making it suitable for machinery, automotive and dynamic "
             "assemblies. The nut can be reused several times while retaining effective locking."),
        ],
        specs=[
            ("Standard", "DIN 985"),
            ("Thread size", f"{m} ({m[1:]}.0 mm)"),
            ("Thread pitch", f"{fnum(d['pitch'])} mm (coarse)"),
            ("Across flats (s)", f"{fnum(d['s'])} mm"),
            ("Thickness (m)", f"{fnum(th)} mm"),
            ("Type", "Nyloc lock nut"),
            ("Material", "As specified"),
            ("Finish", "As specified"),
        ],
        uses=["Vibration-prone assemblies", "Automotive and machinery",
              "Rotating and moving components", "Outdoor and wet environments",
              "Serviceable bolted joints"],
    )


def anchor(m, floating):
    kind = "Floating" if floating else "Fixed"
    key = "floating" if floating else "fixed"
    nut_el = "Floating, self-aligning" if floating else "Fixed, self-locking"
    return dict(
        key=f"{key}-{m.lower()}",
        template="callout",
        family=key,
        title=f"Standard {m} {kind} Anchor Nut",
        subtitle=f"Metric {kind} Anchor Nut (Two-Lug)",
        photo=key,
        callout=(f"{m} internal thread", f"{kind.lower()} nut element"),
        dims=None,
        desc=(("A Standard {} floating anchor nut is a two-lug nut plate with a self-aligning nut "
               "element that moves within its retainer. It compensates for hole misalignment and "
               "speeds up panel assembly.").format(m) if floating else
              ("A Standard {} fixed anchor nut is a two-lug nut plate with a fixed, self-locking "
               "nut element. It provides a permanent, high-strength threaded anchor in thin panels "
               "and structures.").format(m)),
        body=[
            (("A Standard {} Floating Anchor Nut is a two-lug nut plate in which the threaded nut "
              "element is free to move within its retainer. The float compensates for rivet-hole "
              "and panel misalignment, allowing screws to engage easily during assembly.").format(m)
             if floating else
             ("A Standard {} Fixed Anchor Nut is a two-lug nut plate with a fixed, self-locking "
              "threaded element. It provides a permanent, high-strength anchor point in thin sheet "
              "and composite panels.").format(m)),
            ("The nut plate is riveted or spot-welded to the structure and spreads the load over a "
             "wider area than a plain nut. It is widely used in airframe, enclosure and access-panel "
             "assemblies where repeated fastening and reliable thread locking are required."),
        ],
        specs=[
            ("Standard", "As specified"),
            ("Thread size", m),
            ("Type", f"{kind} anchor nut"),
            ("Nut element", nut_el),
            ("Mounting", "Two-lug, riveted"),
            ("Material", "As specified"),
            ("Finish", "As specified"),
        ],
        uses=["Aircraft and airframe panels", "Access doors and covers",
              "Thin-sheet and composite structures", "Equipment enclosures",
              "Repeatedly serviced assemblies"],
    )


def csk(length, std):
    d = DIM["M6"]
    return dict(
        key=f"csk-m6x{length}",
        template="screw",
        family="csk",
        title=f"Standard M6\u00d7{length} CSK Screw",
        subtitle=f"Metric Countersunk Head Screw ({std})",
        photo="csk",
        dims=dict(kind="csk", m="M6", length=length, pitch=d["pitch"]),
        desc=("A Standard M6\u00d7{} CSK screw is a metric fastener with a 100° countersunk head and an "
              "internal hex drive. The conical head seats flush with the surface, leaving a smooth, "
              "snag-free finish.").format(length),
        body=[
            ("A Standard M6×{} CSK Screw is a metric threaded fastener with a 100° countersunk head "
             "and an internal hex (Allen) drive. It has a nominal thread diameter of 6 mm and a "
             "length of {} mm, measured from the top of the head to the tip.").format(length, length),
            ("The conical underside of the head seats into a matching countersink so that the head "
             "finishes flush with the mating surface. This provides accurate alignment, a clean "
             "external profile and reduced risk of snagging, making the screw ideal for panels, "
             "covers and aerodynamic surfaces."),
        ],
        specs=[
            ("Standard", std),
            ("Thread size", "M6 (6.0 mm)"),
            ("Length (L)", f"{length} mm"),
            ("Thread pitch", f"{fnum(d['pitch'])} mm (coarse)"),
            ("Head type", "Countersunk, 100°"),
            ("Drive", "Hex socket (Allen)"),
            ("Material", "AISI 302"),
            ("Finish", "As specified"),
        ],
        uses=["Flush panel and cover assemblies", "Aerospace and transport interiors",
              "Machine guards and cladding", "Electronic equipment housings",
              "Precision mechanical assemblies"],
    )


def bearing():
    return dict(
        key="spherical-bearing",
        template="callout",
        family="bearing",
        title="Standard Spherical Bearing",
        subtitle="Spherical Plain Bearing (Radial)",
        photo="bearing",
        callout=("Spherical sliding contact", "self-aligning"),
        dims=None,
        desc=("A spherical plain bearing is a one-piece bearing with an inner ring and an outer ring "
              "separated by a spherical sliding surface. It accommodates misalignment and combined "
              "radial and axial loads."),
        body=[
            ("A Standard Spherical Bearing consists of an inner ring with a spherical outer surface "
             "and an outer ring with a matching spherical bore. The sliding contact allows angular "
             "misalignment between the shaft and the housing while transmitting radial and axial "
             "loads."),
            ("The bearing is maintenance-free or relubricated depending on the design, and is used "
             "where slow rotation, oscillating motion and misalignment must be accommodated, such as "
             "steering linkages, hydraulic cylinders, suspension and industrial machinery."),
        ],
        specs=[
            ("Standard", "As specified"),
            ("Type", "Spherical plain bearing"),
            ("Bore (d)", "As specified"),
            ("Outside dia. (D)", "As specified"),
            ("Width (B)", "As specified"),
            ("Material", "As specified"),
            ("Finish", "As specified"),
        ],
        uses=["Steering and suspension linkages", "Hydraulic cylinder rod ends",
              "Oscillating and tilting mechanisms", "Industrial machinery",
              "Heavy-duty pivoting joints"],
    )


def rod_end(male):
    tag = "EBLM" if male else "EBRM"
    kind = "Male" if male else "Female"
    thr = "external (male) thread" if male else "internal (female) thread"
    art = "an" if male else "an"
    return dict(
        key=f"rod-{tag.lower()}",
        template="callout",
        family="rod",
        title=f"Standard Articulated Head {tag}",
        subtitle=f"{kind} Rod End Bearing",
        photo="rod_male" if male else "rod_female",
        callout=(f"{thr.split(' ')[0].capitalize()} ({kind.lower()}) thread", "rod end shank"),
        dims=None,
        desc=("An articulated head {} is a rod end bearing with a spherical plain bearing in its "
              "eye and {} {} on the shank. It accommodates misalignment in linkages and control "
              "rods.").format(tag, art, thr),
        body=[
            ("A Standard Articulated Head {} ({}) is a rod end bearing comprising a spherical plain "
             "bearing housed in an eye and {} {} on the shank. The spherical element allows angular "
             "misalignment while the thread provides length adjustment in the linkage.").format(
                tag, kind.lower(), art, thr),
            ("Articulated heads are used in control rods, steering and suspension linkages, "
             "actuators and general mechanical linkages where a combination of tensile/compressive "
             "load and misalignment must be carried."),
        ],
        specs=[
            ("Standard", "As specified"),
            ("Type", f"Articulated head ({tag})"),
            ("Thread", f"{kind} ({thr.split(' ')[0]})"),
            ("Bore", "As specified"),
            ("Material", "As specified"),
            ("Finish", "As specified"),
        ],
        uses=["Control rods and linkages", "Steering and suspension systems",
              "Actuators and cylinders", "Adjustable tie rods",
              "Industrial motion mechanisms"],
    )


def quarter(kind, title, photo, sub, callout, desc_b, uses):
    return dict(
        key=f"qt-{kind}",
        template="callout",
        family="quarter",
        title=title,
        subtitle=sub,
        photo=photo,
        callout=callout,
        dims=None,
        desc=desc_b[0],
        body=[desc_b[0], desc_b[1]],
        specs=[
            ("Standard", "As specified"),
            ("Type", f"Quarter-turn {kind}"),
            ("Mounting", "Panel, quarter-turn"),
            ("Material", "Steel, as specified"),
            ("Finish", "As specified"),
            ("Size", "As specified"),
        ],
        uses=uses,
    )


def qt_bolt():
    return quarter(
        "stud", "Standard Quarter-Turn Bolt", "qt_bolt",
        "Quarter-Turn Fastener Stud",
        ("Cross pin drive", "quarter-turn stud"),
        ("A quarter-turn bolt (stud) is a quick-release fastener with a cross pin that engages a "
         "cam receptacle. A quarter turn locks or releases the panel without tools.",
         "The stud is riveted or clipped to the removable panel and engages a receptacle mounted on "
         "the frame. Its cross pin rides into the receptacle cam, pulling the panel down and locking "
         "it with a quarter turn. Used on access panels, cowlings and service covers."),
        ["Access panels and service covers", "Aircraft and vehicle cowlings",
         "Equipment enclosures", "Quick-release hatches", "Maintenance-friendly assemblies"],
    )


def qt_receptacle():
    return quarter(
        "receptacle", "Standard Quarter-Turn Receptacle", "qt_recep",
        "Quarter-Turn Fastener Receptacle",
        ("Cam receptacle", "quarter-turn receptacle"),
        ("A quarter-turn receptacle is the fixed half of a quick-release fastener. Its internal cam "
         "engages the stud cross pin and locks the panel with a quarter turn.",
         "The receptacle is riveted or mounted to the frame and receives the quarter-turn stud. Its "
         "cam profile guides the cross pin into a locked detent, providing a controlled clamping "
         "force and vibration-resistant closure. Used with matching studs on access panels and "
         "covers."),
        ["Access panels and service covers", "Aircraft and vehicle cowlings",
         "Equipment enclosures", "Quick-release hatches", "Maintenance-friendly assemblies"],
    )


def qt_retainer():
    return quarter(
        "retainer", "Standard Quarter-Turn Retainer", "qt_ret",
        "Quarter-Turn Fastener Retainer",
        ("Retaining plate", "quarter-turn retainer"),
        ("A quarter-turn retainer is a spring plate that holds the stud captive in the panel when "
         "the fastener is open, preventing loss during servicing.",
         "The retainer fits over the quarter-turn stud and is fixed to the panel, keeping the stud "
         "captive while allowing it to float and self-align with the receptacle. This prevents lost "
         "fasteners during maintenance and speeds up panel refitting."),
        ["Captive stud retention", "Access panels and service covers",
         "Aircraft and vehicle cowlings", "Equipment enclosures", "Quick-release hatches"],
    )


def build_pages():
    pages = {}
    pages[10] = [phillips("M3", L, "truss") for L in (10, 12, 16, 20)] + \
                [phillips("M3", L, "slot") for L in (10, 12, 16, 20)]
    pages[17] = [phillips("M4", L, "truss") for L in (10, 12, 16, 20)] + \
                [phillips("M4", L, "slot") for L in (10, 12, 16, 20)]
    pages[24] = [csk(L, std) for L, std in ((10, "LN 9136"), (12, "LN 9135"), (15, "LN 9136"),
                                            (20, "LN 9137"), (25, "LN 9138"))]
    pages[37] = [washer("M2")]
    pages[38] = [washer("M3"), rivet("M3")]
    pages[39] = [lhnut("M4"), nyloc("M4"), anchor("M4", True), anchor("M4", False),
                 washer("M4"), rivet("M4")]
    pages[40] = [lhnut("M6"), nyloc("M6"), anchor("M6", True), anchor("M6", False),
                 washer("M6"), rivet("M6")]
    pages[41] = [lhnut("M8"), nyloc("M8"), anchor("M8", True), anchor("M8", False),
                 washer("M8"), rivet("M8")]
    tail = [bearing(), rod_end(True), rod_end(False), qt_bolt(), qt_receptacle(), qt_retainer()]
    order = []
    for anchor_page in sorted(pages):
        order += [(anchor_page, p) for p in pages[anchor_page]]
    order += [(None, p) for p in tail]
    return order


if __name__ == "__main__":
    o = build_pages()
    print(len(o))
    for a, p in o:
        print(a, p["title"])
