// Vocabulary entries transcribed from the supplied source text.
const collegiateWords = [
    {
        "word": "abase",
        "partOfSpeech": "v.",
        "definition": "To lower in position, estimation, or the like; degrade."
    },
    {
        "word": "abbess",
        "partOfSpeech": "n.",
        "definition": "The lady superior of a nunnery."
    },
    {
        "word": "abbey",
        "partOfSpeech": "n.",
        "definition": "The group of buildings which collectively form the dwelling-place of a society of monks or nuns."
    },
    {
        "word": "abbot",
        "partOfSpeech": "n.",
        "definition": "The superior of a community of monks."
    },
    {
        "word": "abdicate",
        "partOfSpeech": "v.",
        "definition": "To give up (royal power or the like)."
    },
    {
        "word": "abdomen",
        "partOfSpeech": "n.",
        "definition": "In mammals, the visceral cavity between the diaphragm and the pelvic floor; the belly."
    },
    {
        "word": "abdominal",
        "partOfSpeech": "n.",
        "definition": "Of, pertaining to, or situated on the abdomen."
    },
    {
        "word": "abduction",
        "partOfSpeech": "n.",
        "definition": "A carrying away of a person against his will, or illegally."
    },
    {
        "word": "abed",
        "partOfSpeech": "adv.",
        "definition": "In bed; on a bed."
    },
    {
        "word": "aberration",
        "partOfSpeech": "n.",
        "definition": "Deviation from a right, customary, or prescribed course."
    },
    {
        "word": "abet",
        "partOfSpeech": "v.",
        "definition": "To aid, promote, or encourage the commission of (an offense)."
    },
    {
        "word": "abeyance",
        "partOfSpeech": "n.",
        "definition": "A state of suspension or temporary inaction."
    },
    {
        "word": "abhorrence",
        "partOfSpeech": "n.",
        "definition": "The act of detesting extremely."
    },
    {
        "word": "abhorrent",
        "partOfSpeech": "adj.",
        "definition": "Very repugnant; hateful."
    },
    {
        "word": "abidance",
        "partOfSpeech": "n.",
        "definition": "An abiding."
    },
    {
        "word": "abject",
        "partOfSpeech": "adj.",
        "definition": "Sunk to a low condition."
    },
    {
        "word": "abjure",
        "partOfSpeech": "v.",
        "definition": "To recant, renounce, repudiate under oath."
    },
    {
        "word": "able-bodied",
        "partOfSpeech": "adj.",
        "definition": "Competent for physical service."
    },
    {
        "word": "ablution",
        "partOfSpeech": "n.",
        "definition": "A washing or cleansing, especially of the body."
    },
    {
        "word": "abnegate",
        "partOfSpeech": "v.",
        "definition": "To renounce (a right or privilege)."
    },
    {
        "word": "abnormal",
        "partOfSpeech": "adj.",
        "definition": "Not conformed to the ordinary rule or standard."
    },
    {
        "word": "abominable",
        "partOfSpeech": "adj.",
        "definition": "Very hateful."
    },
    {
        "word": "abominate",
        "partOfSpeech": "v.",
        "definition": "To hate violently."
    },
    {
        "word": "abomination",
        "partOfSpeech": "n.",
        "definition": "A very detestable act or practice."
    },
    {
        "word": "aboriginal",
        "partOfSpeech": "adj.",
        "definition": "Primitive; unsophisticated."
    },
    {
        "word": "aborigines",
        "partOfSpeech": "n.",
        "definition": "The original of earliest known inhabitants of a country."
    },
    {
        "word": "aboveboard",
        "partOfSpeech": "adv. & adj.",
        "definition": "Without concealment, fraud, or trickery."
    },
    {
        "word": "abrade",
        "partOfSpeech": "v.",
        "definition": "To wear away the surface or some part of by friction."
    },
    {
        "word": "abrasion",
        "partOfSpeech": "n.",
        "definition": "That which is rubbed o ff."
    },
    {
        "word": "abridge",
        "partOfSpeech": "v.",
        "definition": "To make shorter in words, keeping the essential features, leaning out minor particles."
    },
    {
        "word": "abridgment",
        "partOfSpeech": "n.",
        "definition": "A condensed form as of a book or play."
    },
    {
        "word": "abrogate",
        "partOfSpeech": "v.",
        "definition": "To abolish, repeal."
    },
    {
        "word": "abrupt",
        "partOfSpeech": "adj.",
        "definition": "Beginning, ending, or changing suddenly or with a break."
    },
    {
        "word": "abscess",
        "partOfSpeech": "n.",
        "definition": "A Collection of pus in a cavity formed within some tissue of the body."
    },
    {
        "word": "abscission",
        "partOfSpeech": "n.",
        "definition": "The act of cutting off, as in a surgical operation."
    },
    {
        "word": "abscond",
        "partOfSpeech": "v.",
        "definition": "To depart suddenly and secretly, as for the purpose of escaping arrest."
    },
    {
        "word": "absence",
        "partOfSpeech": "n.",
        "definition": "The fact of not being present or available."
    },
    {
        "word": "absent-minded",
        "partOfSpeech": "adj.",
        "definition": "Lacking in attention to immediate surroundings or business."
    },
    {
        "word": "absolution",
        "partOfSpeech": "n.",
        "definition": "Forgiveness, or passing over of offenses."
    },
    {
        "word": "absolve",
        "partOfSpeech": "v.",
        "definition": "To free from sin or its penalties."
    },
    {
        "word": "absorb",
        "partOfSpeech": "v.",
        "definition": "To drink in or suck up, as a sponge absorbs water."
    },
    {
        "word": "absorption",
        "partOfSpeech": "n.",
        "definition": "The act or process of absorbing."
    },
    {
        "word": "abstain",
        "partOfSpeech": "v.",
        "definition": "To keep oneself back (from doing or using something)."
    },
    {
        "word": "abstemious",
        "partOfSpeech": "adj.",
        "definition": "Characterized by self denial or abstinence, as in the use of drink, food."
    },
    {
        "word": "abstinence",
        "partOfSpeech": "n.",
        "definition": "Self denial."
    },
    {
        "word": "abstruse",
        "partOfSpeech": "adj.",
        "definition": "Dealing with matters difficult to be understood."
    },
    {
        "word": "absurd",
        "partOfSpeech": "adj.",
        "definition": "Inconsistent with reason or common sense."
    },
    {
        "word": "abundant",
        "partOfSpeech": "adj.",
        "definition": "Plentiful."
    },
    {
        "word": "abusive",
        "partOfSpeech": "adj.",
        "definition": "Employing harsh words or ill treatment."
    },
    {
        "word": "abut",
        "partOfSpeech": "v.",
        "definition": "To touch at the end or boundary line."
    },
    {
        "word": "abyss",
        "partOfSpeech": "n.",
        "definition": "Bottomless gulf."
    },
    {
        "word": "academic",
        "partOfSpeech": "adj.",
        "definition": "Of or pertaining to an academy, college, or university."
    },
    {
        "word": "academician",
        "partOfSpeech": "n.",
        "definition": "A member of an academy of literature, art, or science."
    },
    {
        "word": "academy",
        "partOfSpeech": "n.",
        "definition": "Any institution where the higher branches of learning are taught."
    },
    {
        "word": "accede",
        "partOfSpeech": "v.",
        "definition": "To agree."
    },
    {
        "word": "accelerate",
        "partOfSpeech": "v.",
        "definition": "To move faster."
    },
    {
        "word": "accept",
        "partOfSpeech": "v.",
        "definition": "To take when offered."
    },
    {
        "word": "access",
        "partOfSpeech": "n.",
        "definition": "A way of approach or entrance; passage."
    },
    {
        "word": "accessible",
        "partOfSpeech": "adj.",
        "definition": "Approachable."
    },
    {
        "word": "accession",
        "partOfSpeech": "n.",
        "definition": "Induction or elevation, as to dignity, office, or government."
    },
    {
        "word": "accessory",
        "partOfSpeech": "n.",
        "definition": "A person or thing that aids the principal agent."
    },
    {
        "word": "acclaim",
        "partOfSpeech": "v.",
        "definition": "To utter with a shout."
    },
    {
        "word": "accommodate",
        "partOfSpeech": "v.",
        "definition": "To furnish something as a kindness or favor."
    },
    {
        "word": "accompaniment",
        "partOfSpeech": "n.",
        "definition": "A subordinate part or parts, enriching or supporting the leading part."
    },
    {
        "word": "accompanist",
        "partOfSpeech": "n.",
        "definition": "One who or that which accompanies."
    },
    {
        "word": "accompany",
        "partOfSpeech": "v.",
        "definition": "To go with, or be associated with, as a companion."
    },
    {
        "word": "accomplice",
        "partOfSpeech": "n.",
        "definition": "An associate in wrong-doing."
    },
    {
        "word": "accomplish",
        "partOfSpeech": "v.",
        "definition": "To bring to pass."
    },
    {
        "word": "accordion",
        "partOfSpeech": "n.",
        "definition": "A portable free-reed musical instrument."
    },
    {
        "word": "accost",
        "partOfSpeech": "v.",
        "definition": "To speak to."
    },
    {
        "word": "account",
        "partOfSpeech": "n.",
        "definition": "A record or statement of receipts and expenditures, or of business transactions."
    },
    {
        "word": "accouter",
        "partOfSpeech": "v.",
        "definition": "To dress."
    },
    {
        "word": "accredit",
        "partOfSpeech": "v.",
        "definition": "To give credit or authority to."
    },
    {
        "word": "accumulate",
        "partOfSpeech": "v.",
        "definition": "To become greater in quantity or number."
    },
    {
        "word": "accuracy",
        "partOfSpeech": "n.",
        "definition": "Exactness."
    },
    {
        "word": "accurate",
        "partOfSpeech": "adj.",
        "definition": "Conforming exactly to truth or to a standard."
    },
    {
        "word": "accursed",
        "partOfSpeech": "adj.",
        "definition": "Doomed to evil, misery, or misfortune."
    },
    {
        "word": "accusation",
        "partOfSpeech": "n.",
        "definition": "A charge of crime, misdemeanor, or error."
    },
    {
        "word": "accusatory",
        "partOfSpeech": "adj.",
        "definition": "Of, pertaining to, or involving an accusation."
    },
    {
        "word": "accuse",
        "partOfSpeech": "v.",
        "definition": "To charge with wrong doing, misconduct, or error."
    },
    {
        "word": "accustom",
        "partOfSpeech": "v.",
        "definition": "To make familiar by use."
    },
    {
        "word": "acerbity",
        "partOfSpeech": "n.",
        "definition": "Sourness, with bitterness and astringency."
    },
    {
        "word": "acetate",
        "partOfSpeech": "n.",
        "definition": "A salt of acetic acid."
    },
    {
        "word": "acetic",
        "partOfSpeech": "adj.",
        "definition": "Of, pertaining to, or of the nature of vinegar."
    },
    {
        "word": "ache",
        "partOfSpeech": "v.",
        "definition": "To be in pain or distress."
    },
    {
        "word": "Achillean",
        "partOfSpeech": "adj.",
        "definition": "Invulnerable."
    },
    {
        "word": "achromatic",
        "partOfSpeech": "adj.",
        "definition": "Colorless,"
    },
    {
        "word": "acid",
        "partOfSpeech": "n.",
        "definition": "A sour substance."
    },
    {
        "word": "acidify",
        "partOfSpeech": "v.",
        "definition": "To change into acid."
    },
    {
        "word": "acknowledge",
        "partOfSpeech": "v.",
        "definition": "To recognize; to admit the genuineness or validity of."
    },
    {
        "word": "acknowledgment",
        "partOfSpeech": "n.",
        "definition": "Recognition."
    },
    {
        "word": "acme",
        "partOfSpeech": "n.",
        "definition": "The highest point, or summit."
    },
    {
        "word": "acoustic",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the act or sense of hearing."
    },
    {
        "word": "acquaint",
        "partOfSpeech": "v.",
        "definition": "To make familiar or conversant."
    },
    {
        "word": "acquiesce",
        "partOfSpeech": "v.",
        "definition": "To comply; submit."
    },
    {
        "word": "acquiescence",
        "partOfSpeech": "n.",
        "definition": "Passive consent."
    },
    {
        "word": "acquire",
        "partOfSpeech": "v.",
        "definition": "To get as one's own."
    },
    {
        "word": "acquisition",
        "partOfSpeech": "n.",
        "definition": "Anything gained, or made one's own, usually by effort or labor."
    },
    {
        "word": "acquit",
        "partOfSpeech": "v.",
        "definition": "To free or clear, as from accusation."
    },
    {
        "word": "acquittal",
        "partOfSpeech": "n.",
        "definition": "A discharge from accusation by judicial action."
    },
    {
        "word": "acquittance",
        "partOfSpeech": "n.",
        "definition": "Release or discharge from indebtedness, obligation, or responsibility."
    },
    {
        "word": "acreage",
        "partOfSpeech": "n.",
        "definition": "Quantity or extent of land, especially of cultivated land."
    },
    {
        "word": "acrid",
        "partOfSpeech": "adj.",
        "definition": "Harshly pungent or bitter."
    },
    {
        "word": "acrimonious",
        "partOfSpeech": "adj.",
        "definition": "Full of bitterness."
    },
    {
        "word": "acrimony",
        "partOfSpeech": "n.",
        "definition": "Sharpness or bitterness of speech or temper."
    },
    {
        "word": "actionable",
        "partOfSpeech": "adj.",
        "definition": "Affording cause for instituting an action, as trespass, slanderous words."
    },
    {
        "word": "actuality",
        "partOfSpeech": "n.",
        "definition": "Any reality."
    },
    {
        "word": "actuary",
        "partOfSpeech": "n.",
        "definition": "An officer, as of an insurance company, who calculates and states the ri sks and premiums."
    },
    {
        "word": "actuate",
        "partOfSpeech": "v.",
        "definition": "To move or incite to action."
    },
    {
        "word": "acumen",
        "partOfSpeech": "n.",
        "definition": "Quickness of intellectual insight, or discernment; keenness of discrimination."
    },
    {
        "word": "acute",
        "partOfSpeech": "adj.",
        "definition": "Having fine and penetrating discernment."
    },
    {
        "word": "adamant",
        "partOfSpeech": "n.",
        "definition": "Any substance of exceeding hardness or impenetrability."
    },
    {
        "word": "addendum",
        "partOfSpeech": "n.",
        "definition": "Something added, or to be added."
    },
    {
        "word": "addle",
        "partOfSpeech": "v.",
        "definition": "To make inefficient or worthless; muddle."
    },
    {
        "word": "adduce",
        "partOfSpeech": "v.",
        "definition": "To bring forward or name for consideration."
    },
    {
        "word": "adhere",
        "partOfSpeech": "v.",
        "definition": "To stick fast or together."
    },
    {
        "word": "adherence",
        "partOfSpeech": "n.",
        "definition": "Attachment."
    },
    {
        "word": "adherent",
        "partOfSpeech": "adj.",
        "definition": "Clinging or sticking fast."
    },
    {
        "word": "adhesion",
        "partOfSpeech": "n.",
        "definition": "The state of being attached or joined."
    },
    {
        "word": "adieu",
        "partOfSpeech": "inter.",
        "definition": "Good-by; farewell."
    },
    {
        "word": "adjacency",
        "partOfSpeech": "n.",
        "definition": "The state of being adjacent."
    },
    {
        "word": "adjacent",
        "partOfSpeech": "n.",
        "definition": "That which is near or bordering upon."
    },
    {
        "word": "adjudge",
        "partOfSpeech": "v.",
        "definition": "To award or bestow by formal decision."
    },
    {
        "word": "adjunct",
        "partOfSpeech": "n.",
        "definition": "Something joined to or connected with another thing, but holding a subordinate place."
    },
    {
        "word": "adjuration",
        "partOfSpeech": "n.",
        "definition": "A vehement appeal."
    },
    {
        "word": "adjutant",
        "partOfSpeech": "adj.",
        "definition": "Auxiliary."
    },
    {
        "word": "administrator",
        "partOfSpeech": "n.",
        "definition": "One who manages affairs of any kind."
    },
    {
        "word": "admissible",
        "partOfSpeech": "adj.",
        "definition": "Having the right or privilege of entry."
    },
    {
        "word": "admittance",
        "partOfSpeech": "n.",
        "definition": "Entrance, or the right or permission to enter."
    },
    {
        "word": "admonish",
        "partOfSpeech": "v.",
        "definition": "To warn of a fault."
    },
    {
        "word": "admonition",
        "partOfSpeech": "n.",
        "definition": "Gentle reproof."
    },
    {
        "word": "ado",
        "partOfSpeech": "n.",
        "definition": "unnecessary activity or ceremony."
    },
    {
        "word": "adoration",
        "partOfSpeech": "n.",
        "definition": "Profound devotion."
    },
    {
        "word": "adroit",
        "partOfSpeech": "adj.",
        "definition": "Having skill in the use of the bodily or mental powers."
    },
    {
        "word": "adulterant",
        "partOfSpeech": "n.",
        "definition": "An adulterating substance."
    },
    {
        "word": "adulterate",
        "partOfSpeech": "v.",
        "definition": "To make impure by the admixture of other or baser ingredients."
    },
    {
        "word": "adumbrate",
        "partOfSpeech": "v.",
        "definition": "To represent beforehand in outline or by emblem."
    },
    {
        "word": "advent",
        "partOfSpeech": "n.",
        "definition": "The coming or arrival, as of any important change, event, state, or personage."
    },
    {
        "word": "adverse",
        "partOfSpeech": "adj.",
        "definition": "Opposing or opposed."
    },
    {
        "word": "adversity",
        "partOfSpeech": "n.",
        "definition": "Misfortune."
    },
    {
        "word": "advert",
        "partOfSpeech": "v.",
        "definition": "To refer incidentally."
    },
    {
        "word": "advertiser",
        "partOfSpeech": "n.",
        "definition": "One who advertises, especially in newspapers."
    },
    {
        "word": "advisory",
        "partOfSpeech": "adj.",
        "definition": "Not mandatory."
    },
    {
        "word": "advocacy",
        "partOfSpeech": "n.",
        "definition": "The act of pleading a cause."
    },
    {
        "word": "advocate",
        "partOfSpeech": "n.",
        "definition": "One who pleads the cause of another, as in a legal or ecclesiastical court."
    },
    {
        "word": "aerial",
        "partOfSpeech": "adj.",
        "definition": "Of, pertaining to, or like the air."
    },
    {
        "word": "aeronaut",
        "partOfSpeech": "n.",
        "definition": "One who navigates the air, a balloonist."
    },
    {
        "word": "aeronautics",
        "partOfSpeech": "n.",
        "definition": "the art or practice of flying aircraft"
    },
    {
        "word": "aerostat",
        "partOfSpeech": "n.",
        "definition": "A balloon or other apparatus floating in or sustained by the air."
    },
    {
        "word": "aerostatics",
        "partOfSpeech": "n.",
        "definition": "The branch of pneumatics that treats of the equilibrium, pressure, and mechanical properties."
    },
    {
        "word": "affable",
        "partOfSpeech": "adj.",
        "definition": "Easy to approach."
    },
    {
        "word": "affect",
        "partOfSpeech": "v.",
        "definition": "To act upon"
    },
    {
        "word": "affectation",
        "partOfSpeech": "n.",
        "definition": "A studied or ostentatious pretense or attempt."
    },
    {
        "word": "affiliate",
        "partOfSpeech": "n.",
        "definition": "Some auxiliary person or thing."
    },
    {
        "word": "affirmative",
        "partOfSpeech": "adj.",
        "definition": "Answering yes; to a question at issue."
    },
    {
        "word": "affix",
        "partOfSpeech": "v.",
        "definition": "To fasten."
    },
    {
        "word": "affluence",
        "partOfSpeech": "n.",
        "definition": "A profuse or abundant supply of riches."
    },
    {
        "word": "affront",
        "partOfSpeech": "n.",
        "definition": "An open insult or indignity."
    },
    {
        "word": "afire",
        "partOfSpeech": "adv. & adj.",
        "definition": "On fire, literally or figuratively."
    },
    {
        "word": "afoot",
        "partOfSpeech": "adv.",
        "definition": "In progress."
    },
    {
        "word": "aforesaid",
        "partOfSpeech": "adj.",
        "definition": "Said in a preceding part or before."
    },
    {
        "word": "afresh",
        "partOfSpeech": "adv.",
        "definition": "Once more, after rest or interval."
    },
    {
        "word": "afterthought",
        "partOfSpeech": "n.",
        "definition": "A thought that comes later than its appropriate or expected time."
    },
    {
        "word": "agglomerate",
        "partOfSpeech": "v.",
        "definition": "To pile or heap together."
    },
    {
        "word": "aggrandize",
        "partOfSpeech": "v.",
        "definition": "To cause to appear greatly."
    },
    {
        "word": "aggravate",
        "partOfSpeech": "v.",
        "definition": "To make heavier, worse, or more burdensome."
    },
    {
        "word": "aggravation",
        "partOfSpeech": "n.",
        "definition": "The fact of being made heavier or more heinous, as a crime , offense, misfortune, etc."
    },
    {
        "word": "aggregate",
        "partOfSpeech": "n.",
        "definition": "The entire number, sum, mass, or quantity of something."
    },
    {
        "word": "aggress",
        "partOfSpeech": "v.",
        "definition": "To make the first attack."
    },
    {
        "word": "aggression",
        "partOfSpeech": "n.",
        "definition": "An unprovoked attack."
    },
    {
        "word": "aggrieve",
        "partOfSpeech": "v.",
        "definition": "To give grief or sorrow to."
    },
    {
        "word": "aghast",
        "partOfSpeech": "adj.",
        "definition": "Struck with terror and amazement."
    },
    {
        "word": "agile",
        "partOfSpeech": "adj.",
        "definition": "Able to move or act quickly, physically, or mentally."
    },
    {
        "word": "agitate",
        "partOfSpeech": "v.",
        "definition": "To move or excite (the feelings or thoughts)."
    },
    {
        "word": "agrarian",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to land, especially agricultural land."
    },
    {
        "word": "aide-de-camp",
        "partOfSpeech": "n.",
        "definition": "An officer who receives and transmits the orders of the general."
    },
    {
        "word": "ailment",
        "partOfSpeech": "n.",
        "definition": "Slight sickness."
    },
    {
        "word": "airy",
        "partOfSpeech": "adj.",
        "definition": "Delicate, ethereal."
    },
    {
        "word": "akin",
        "partOfSpeech": "adj.",
        "definition": "Of similar nature or qualities."
    },
    {
        "word": "alabaster",
        "partOfSpeech": "n.",
        "definition": "A white or delicately tinted fine-grained gypsum."
    },
    {
        "word": "alacrity",
        "partOfSpeech": "n.",
        "definition": "Cheerful willingness."
    },
    {
        "word": "albeit",
        "partOfSpeech": "conj.",
        "definition": "Even though."
    },
    {
        "word": "albino",
        "partOfSpeech": "n.",
        "definition": "A person with milky white skin and hair, and eyes with bright red pupil and usually pink iris."
    },
    {
        "word": "album",
        "partOfSpeech": "n.",
        "definition": "A book whose leaves are so made to form paper frames for holding photographs or the like."
    },
    {
        "word": "alchemy",
        "partOfSpeech": "n.",
        "definition": "Chemistry of the middle ages, characterized by the pursuit of changing base metals to gold."
    },
    {
        "word": "alcohol",
        "partOfSpeech": "n.",
        "definition": "A volatile, inflammable, colorless liquid of a penetrating odor and burning taste."
    },
    {
        "word": "alcoholism",
        "partOfSpeech": "n.",
        "definition": "A condition resulting from the inordinate or persistent use of alcoholic beverages."
    },
    {
        "word": "alcove",
        "partOfSpeech": "n.",
        "definition": "A covered recess connected with or at the side of a larger room."
    },
    {
        "word": "alder",
        "partOfSpeech": "n.",
        "definition": "Any shrub or small tree of the genus Alumnus, of the oak family."
    },
    {
        "word": "alderman",
        "partOfSpeech": "n.",
        "definition": "A member of a municipal legislative body, who usually exercises also certain judicial functions."
    },
    {
        "word": "aldermanship",
        "partOfSpeech": "n.",
        "definition": "The dignity, condition, office, or term of office of an alderman."
    },
    {
        "word": "alias",
        "partOfSpeech": "n.",
        "definition": "An assumed name."
    },
    {
        "word": "alien",
        "partOfSpeech": "n.",
        "definition": "One who owes allegiance to a foreign government."
    },
    {
        "word": "alienable",
        "partOfSpeech": "adj.",
        "definition": "Capable of being aliened or alienated, as lands."
    },
    {
        "word": "alienate",
        "partOfSpeech": "v.",
        "definition": "To cause to turn away."
    },
    {
        "word": "alienation",
        "partOfSpeech": "n.",
        "definition": "Estrangement."
    },
    {
        "word": "aliment",
        "partOfSpeech": "n.",
        "definition": "That which nourishes."
    },
    {
        "word": "alkali",
        "partOfSpeech": "n.",
        "definition": "Anything that will neutralize an acid, as lime, magnesia, etc."
    },
    {
        "word": "allay",
        "partOfSpeech": "v.",
        "definition": "To calm the violence or reduce the intensity of; mitigate."
    },
    {
        "word": "allege",
        "partOfSpeech": "v.",
        "definition": "To assert to be true, especially in a formal manner, as in court."
    },
    {
        "word": "allegory",
        "partOfSpeech": "n.",
        "definition": "The setting forth of a subject under the guise of another subject of aptly suggestive likeness."
    },
    {
        "word": "alleviate",
        "partOfSpeech": "v.",
        "definition": "To make less burdensome or less hard to bear."
    },
    {
        "word": "alley",
        "partOfSpeech": "n.",
        "definition": "A narrow street, garden path, walk, or the like."
    },
    {
        "word": "alliance",
        "partOfSpeech": "n.",
        "definition": "Any combination or union for some common purpose."
    },
    {
        "word": "allot",
        "partOfSpeech": "v.",
        "definition": "To assign a definite thing or part to a certain person."
    },
    {
        "word": "allotment",
        "partOfSpeech": "n.",
        "definition": "Portion."
    },
    {
        "word": "allude",
        "partOfSpeech": "v.",
        "definition": "To refer incidentally, or by suggestion."
    },
    {
        "word": "allusion",
        "partOfSpeech": "n.",
        "definition": "An indirect and incidental reference to something without definite mention of it."
    },
    {
        "word": "alluvion",
        "partOfSpeech": "n.",
        "definition": "Flood."
    },
    {
        "word": "ally",
        "partOfSpeech": "n.",
        "definition": "A person or thing connected with another, usually in some relation of helpfulness."
    },
    {
        "word": "almanac",
        "partOfSpeech": "n.",
        "definition": "A series of tables giving the days of the week together with certain astronomical information."
    },
    {
        "word": "aloof",
        "partOfSpeech": "adv.",
        "definition": "Not in sympathy with or desiring to associate with others."
    },
    {
        "word": "altar",
        "partOfSpeech": "n.",
        "definition": "Any raised place or structure on which sacrifices may be offered or incense burned."
    },
    {
        "word": "alter",
        "partOfSpeech": "v.",
        "definition": "To make change in."
    },
    {
        "word": "alteration",
        "partOfSpeech": "n.",
        "definition": "Change or modification."
    },
    {
        "word": "altercate",
        "partOfSpeech": "v.",
        "definition": "To contend angrily or zealously in words."
    },
    {
        "word": "alternate",
        "partOfSpeech": "n.",
        "definition": "One chosen to act in place of another, in case of the absence or incapacity of that other."
    },
    {
        "word": "alternative",
        "partOfSpeech": "n.",
        "definition": "Something that may or must exist, be taken or chosen, or done instead of something else."
    },
    {
        "word": "altitude",
        "partOfSpeech": "n.",
        "definition": "Vertical distance or elevation above any point or base-level, as the sea."
    },
    {
        "word": "alto",
        "partOfSpeech": "n.",
        "definition": "The lowest or deepest female voice or part."
    },
    {
        "word": "altruism",
        "partOfSpeech": "n.",
        "definition": "Benevolence to others on subordination to self-interest."
    },
    {
        "word": "altruist",
        "partOfSpeech": "n.",
        "definition": "One who advocates or practices altruism."
    },
    {
        "word": "amalgam",
        "partOfSpeech": "n.",
        "definition": "An alloy or union of mercury with another metal."
    },
    {
        "word": "amalgamate",
        "partOfSpeech": "v.",
        "definition": "To mix or blend together in a homogeneous body."
    },
    {
        "word": "amateur",
        "partOfSpeech": "adj.",
        "definition": "Practicing an art or occupation for the love of it, but not as a profession."
    },
    {
        "word": "amatory",
        "partOfSpeech": "adj.",
        "definition": "Designed to excite love."
    },
    {
        "word": "ambidextrous",
        "partOfSpeech": "adj.",
        "definition": "Having the ability of using both hands with equal skill or ease."
    },
    {
        "word": "ambiguous",
        "partOfSpeech": "adj.",
        "definition": "Having a double meaning."
    },
    {
        "word": "ambitious",
        "partOfSpeech": "adj.",
        "definition": "Eagerly desirous and aspiring."
    },
    {
        "word": "ambrosial",
        "partOfSpeech": "adj.",
        "definition": "Divinely sweet, fragrant, or delicious."
    },
    {
        "word": "ambulance",
        "partOfSpeech": "n.",
        "definition": "A vehicle fitted for conveying the sick and wounded."
    },
    {
        "word": "ambulate",
        "partOfSpeech": "v.",
        "definition": "To walk about"
    },
    {
        "word": "ambush",
        "partOfSpeech": "n.",
        "definition": "The act or state of lying concealed for the purpose of surprising or attacking the enemy."
    },
    {
        "word": "ameliorate",
        "partOfSpeech": "v.",
        "definition": "To relieve, as from pain or hardship"
    },
    {
        "word": "amenable",
        "partOfSpeech": "adj.",
        "definition": "Willing and ready to submit."
    },
    {
        "word": "Americanism",
        "partOfSpeech": "n.",
        "definition": "A peculiar sense in which an English word or phrase is used in the United States."
    },
    {
        "word": "amicable",
        "partOfSpeech": "adj.",
        "definition": "Done in a friendly spirit."
    },
    {
        "word": "amity",
        "partOfSpeech": "n.",
        "definition": "Friendship."
    },
    {
        "word": "amorous",
        "partOfSpeech": "adj.",
        "definition": "Having a propensity for falling in love."
    },
    {
        "word": "amorphous",
        "partOfSpeech": "adj.",
        "definition": "Without determinate shape."
    },
    {
        "word": "amour",
        "partOfSpeech": "n.",
        "definition": "A love-affair, especially one of an illicit nature."
    },
    {
        "word": "ampere",
        "partOfSpeech": "n.",
        "definition": "The practical unit of electric-current strength."
    },
    {
        "word": "ampersand",
        "partOfSpeech": "n.",
        "definition": "The character &; and."
    },
    {
        "word": "amphibious",
        "partOfSpeech": "adj.",
        "definition": "Living both on land and in water."
    },
    {
        "word": "amphitheater",
        "partOfSpeech": "n.",
        "definition": "An edifice of elliptical shape, constructed about a central open space or arena."
    },
    {
        "word": "amplitude",
        "partOfSpeech": "n.",
        "definition": "Largeness."
    },
    {
        "word": "amply",
        "partOfSpeech": "adv.",
        "definition": "Sufficiently."
    },
    {
        "word": "amputate",
        "partOfSpeech": "v.",
        "definition": "To remove by cutting, as a limb or some portion of the body."
    },
    {
        "word": "amusement",
        "partOfSpeech": "n.",
        "definition": "Diversion."
    },
    {
        "word": "anachronism",
        "partOfSpeech": "n.",
        "definition": "Anything occurring or existing out of its proper time."
    },
    {
        "word": "anagram",
        "partOfSpeech": "n.",
        "definition": "The letters of a word or phrase so transposed as to make a different word or phrase."
    },
    {
        "word": "analogous",
        "partOfSpeech": "adj.",
        "definition": "Corresponding (to some other) in certain respects, as in form, proportion, relations."
    },
    {
        "word": "analogy",
        "partOfSpeech": "n.",
        "definition": "Reasoning in which from certain and known relations or resemblance others are formed."
    },
    {
        "word": "analyst",
        "partOfSpeech": "n.",
        "definition": "One who analyzes or makes use of the analytical method."
    },
    {
        "word": "analyze",
        "partOfSpeech": "v.",
        "definition": "To examine minutely or critically."
    },
    {
        "word": "anarchy",
        "partOfSpeech": "n.",
        "definition": "Absence or utter disregard of government."
    },
    {
        "word": "anathema",
        "partOfSpeech": "n.",
        "definition": "Anything forbidden, as by social usage."
    },
    {
        "word": "anatomy",
        "partOfSpeech": "n.",
        "definition": "That branch of morphology which treats of the structure of organisms."
    },
    {
        "word": "ancestry",
        "partOfSpeech": "n.",
        "definition": "One's ancestors collectively."
    },
    {
        "word": "anecdote",
        "partOfSpeech": "n.",
        "definition": "A brief account of some interesting event or incident."
    },
    {
        "word": "anemia",
        "partOfSpeech": "n.",
        "definition": "Deficiency of blood or red corpuscles."
    },
    {
        "word": "anemic",
        "partOfSpeech": "adj.",
        "definition": "Affected with anemia."
    },
    {
        "word": "anemometer",
        "partOfSpeech": "n.",
        "definition": "An instrument for measuring the force or velocity of wind."
    },
    {
        "word": "anesthetic",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to or producing loss of sensation."
    },
    {
        "word": "anew",
        "partOfSpeech": "adv.",
        "definition": "Once more."
    },
    {
        "word": "angelic",
        "partOfSpeech": "adj.",
        "definition": "Saintly."
    },
    {
        "word": "Anglophobia",
        "partOfSpeech": "n.",
        "definition": "Hatred or dread of England or of what is English."
    },
    {
        "word": "Anglo-Saxon",
        "partOfSpeech": "n.",
        "definition": "The entire English race wherever found, as in Europe, the United States, or India."
    },
    {
        "word": "angular",
        "partOfSpeech": "adj.",
        "definition": "Sharp-cornered."
    },
    {
        "word": "anhydrous",
        "partOfSpeech": "adj.",
        "definition": "Withered."
    },
    {
        "word": "animadversion",
        "partOfSpeech": "n.",
        "definition": "The utterance of criticism or censure."
    },
    {
        "word": "animadvert",
        "partOfSpeech": "v.",
        "definition": "To pass criticism or censure."
    },
    {
        "word": "animalcule",
        "partOfSpeech": "n.",
        "definition": "An animal of microscopic smallness."
    },
    {
        "word": "animate",
        "partOfSpeech": "v.",
        "definition": "To make alive."
    },
    {
        "word": "animosity",
        "partOfSpeech": "n.",
        "definition": "Hatred."
    },
    {
        "word": "annalist",
        "partOfSpeech": "n.",
        "definition": "Historian."
    },
    {
        "word": "annals",
        "partOfSpeech": "n.",
        "definition": "A record of events in their chronological order, year by year."
    },
    {
        "word": "annex",
        "partOfSpeech": "v.",
        "definition": "To add or affix at the end."
    },
    {
        "word": "annihilate",
        "partOfSpeech": "v.",
        "definition": "To destroy absolutely."
    },
    {
        "word": "annotate",
        "partOfSpeech": "v.",
        "definition": "To make explanatory or critical notes on or upon."
    },
    {
        "word": "annual",
        "partOfSpeech": "adj.",
        "definition": "Occurring every year."
    },
    {
        "word": "annuity",
        "partOfSpeech": "n.",
        "definition": "An annual allowance, payment, or income."
    },
    {
        "word": "annunciation",
        "partOfSpeech": "n.",
        "definition": "Proclamation."
    },
    {
        "word": "anode",
        "partOfSpeech": "n.",
        "definition": "The point where or path by which a voltaic current enters an electrolyte or the like."
    },
    {
        "word": "anonymous",
        "partOfSpeech": "adj.",
        "definition": "Of unknown authorship."
    },
    {
        "word": "antagonism",
        "partOfSpeech": "n.",
        "definition": "Mutual opposition or resistance of counteracting forces, principles, or persons."
    },
    {
        "word": "Antarctic",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the south pole or the regions near it."
    },
    {
        "word": "ante",
        "partOfSpeech": "v.",
        "definition": "In the game of poker, to put up a stake before the cards are dealt."
    },
    {
        "word": "antecede",
        "partOfSpeech": "v.",
        "definition": "To precede."
    },
    {
        "word": "antecedent",
        "partOfSpeech": "n.",
        "definition": "One who or that which precedes or goes before, as in time, place, rank, order, or causality."
    },
    {
        "word": "antechamber",
        "partOfSpeech": "n.",
        "definition": "A waiting room for those who seek audience."
    },
    {
        "word": "antedate",
        "partOfSpeech": "v.",
        "definition": "To assign or affix a date to earlier than the actual one."
    },
    {
        "word": "antediluvian",
        "partOfSpeech": "adj.",
        "definition": "Of or pertaining to the times, things, events before the great flood in the days of Noah."
    },
    {
        "word": "antemeridian",
        "partOfSpeech": "adj.",
        "definition": "Before noon."
    },
    {
        "word": "antemundane",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to time before the world's creation."
    },
    {
        "word": "antenatal",
        "partOfSpeech": "adj.",
        "definition": "Occurring or existing before birth."
    },
    {
        "word": "anterior",
        "partOfSpeech": "adj.",
        "definition": "Prior."
    },
    {
        "word": "anteroom",
        "partOfSpeech": "n.",
        "definition": "A room situated before and opening into another, usually larger."
    },
    {
        "word": "anthology",
        "partOfSpeech": "n.",
        "definition": "A collection of extracts from the writings of various authors."
    },
    {
        "word": "anthracite",
        "partOfSpeech": "n.",
        "definition": "Hard coal."
    },
    {
        "word": "anthropology",
        "partOfSpeech": "n.",
        "definition": "The science of man in general."
    },
    {
        "word": "anthropomorphous",
        "partOfSpeech": "adj.",
        "definition": "Having or resembling human form."
    },
    {
        "word": "antic",
        "partOfSpeech": "n.",
        "definition": "A grotesque, ludicrous, or fantastic action."
    },
    {
        "word": "Antichrist",
        "partOfSpeech": "n.",
        "definition": "Any opponent or enemy of Christ, whether a person or a power."
    },
    {
        "word": "anticlimax",
        "partOfSpeech": "n.",
        "definition": "A gradual or sudden decrease in the importance or impressiveness of what is said."
    },
    {
        "word": "anticyclone",
        "partOfSpeech": "n.",
        "definition": "An atmospheric condition of high central pressure, with currents flowing outward."
    },
    {
        "word": "antidote",
        "partOfSpeech": "n.",
        "definition": "Anything that will counteract or remove the effects of poison, disease, or the like."
    },
    {
        "word": "antilogy",
        "partOfSpeech": "n.",
        "definition": "Inconsistency or contradiction in terms or ideas."
    },
    {
        "word": "antipathize",
        "partOfSpeech": "v.",
        "definition": "To show or feel a feeling of antagonism, aversion, or dislike."
    },
    {
        "word": "antiphon",
        "partOfSpeech": "n.",
        "definition": "A response or alteration of responses, generally musical."
    },
    {
        "word": "antiphony",
        "partOfSpeech": "n.",
        "definition": "An anthem or other composition sung responsively."
    },
    {
        "word": "antipodes",
        "partOfSpeech": "n.",
        "definition": "A place or region on the opposite side of the earth."
    },
    {
        "word": "antiquary",
        "partOfSpeech": "n.",
        "definition": "One who collects and examines old things, as coins, books, medals, weapons, etc."
    },
    {
        "word": "antiquate",
        "partOfSpeech": "v.",
        "definition": "To make old or out of date."
    },
    {
        "word": "antique",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to ancient times."
    },
    {
        "word": "antiseptic",
        "partOfSpeech": "n.",
        "definition": "Anything that destroys or restrains the growth of putrefactive micro-organisms."
    },
    {
        "word": "antislavery",
        "partOfSpeech": "adj.",
        "definition": "Opposed to human slavery."
    },
    {
        "word": "antispasmodic",
        "partOfSpeech": "adj.",
        "definition": "Tending to prevent or relieve non-inflammatory spasmodic affections."
    },
    {
        "word": "antistrophe",
        "partOfSpeech": "n.",
        "definition": "The inversion of terms in successive classes, as in “the home of joy” and “the joy of home”."
    },
    {
        "word": "antitoxin",
        "partOfSpeech": "n.",
        "definition": "A substance which neutralizes the poisonous products of micro-organisms."
    },
    {
        "word": "antonym",
        "partOfSpeech": "n.",
        "definition": "A word directly opposed to another in meaning."
    },
    {
        "word": "anxious",
        "partOfSpeech": "adj.",
        "definition": "Distressed in mind respecting some uncertain matter."
    },
    {
        "word": "apathy",
        "partOfSpeech": "n.",
        "definition": "Insensibility to emotion or passionate feeling."
    },
    {
        "word": "aperture",
        "partOfSpeech": "n.",
        "definition": "Hole."
    },
    {
        "word": "apex",
        "partOfSpeech": "n.",
        "definition": "The highest point, as of a mountain."
    },
    {
        "word": "aphorism",
        "partOfSpeech": "n.",
        "definition": "Proverb."
    },
    {
        "word": "apiary",
        "partOfSpeech": "n.",
        "definition": "A place where bees are kept."
    },
    {
        "word": "apogee",
        "partOfSpeech": "n.",
        "definition": "The climax."
    },
    {
        "word": "apology",
        "partOfSpeech": "n.",
        "definition": "A disclaimer of intentional error or offense."
    },
    {
        "word": "apostasy",
        "partOfSpeech": "n.",
        "definition": "A total departure from one's faith or religion."
    },
    {
        "word": "apostate",
        "partOfSpeech": "adj.",
        "definition": "False."
    },
    {
        "word": "apostle",
        "partOfSpeech": "n.",
        "definition": "Any messenger commissioned by or as by divine authority."
    },
    {
        "word": "apothecary",
        "partOfSpeech": "n.",
        "definition": "One who keeps drugs for sale and puts up prescriptions."
    },
    {
        "word": "apotheosis",
        "partOfSpeech": "n.",
        "definition": "Deification."
    },
    {
        "word": "appall",
        "partOfSpeech": "v.",
        "definition": "To fill with dismay or horror."
    },
    {
        "word": "apparent",
        "partOfSpeech": "adj.",
        "definition": "Easily understood."
    },
    {
        "word": "apparition",
        "partOfSpeech": "n.",
        "definition": "Ghost."
    },
    {
        "word": "appease",
        "partOfSpeech": "v.",
        "definition": "To soothe by quieting anger or indignation."
    },
    {
        "word": "appellate",
        "partOfSpeech": "adj.",
        "definition": "Capable of being appealed to."
    },
    {
        "word": "appellation",
        "partOfSpeech": "n.",
        "definition": "The name or title by which a particular person, class, or thing is called."
    },
    {
        "word": "append",
        "partOfSpeech": "v.",
        "definition": "To add or attach, as something accessory, subordinate, or supplementary."
    },
    {
        "word": "appertain",
        "partOfSpeech": "v.",
        "definition": "To belong, as by right, fitness, association, classification, possession, or natural relation."
    },
    {
        "word": "apposite",
        "partOfSpeech": "adj.",
        "definition": "Appropriate."
    },
    {
        "word": "apposition",
        "partOfSpeech": "n.",
        "definition": "The act of placing side by side, together, or in contact."
    },
    {
        "word": "appraise",
        "partOfSpeech": "v.",
        "definition": "To estimate the money value of."
    },
    {
        "word": "appreciable",
        "partOfSpeech": "adj.",
        "definition": "Capable of being discerned by the senses or intellect."
    },
    {
        "word": "apprehend",
        "partOfSpeech": "v.",
        "definition": "To make a prisoner of (a person) in the name of the law."
    },
    {
        "word": "apprehensible",
        "partOfSpeech": "adj.",
        "definition": "Capable of being conceived."
    },
    {
        "word": "approbation",
        "partOfSpeech": "n.",
        "definition": "Sanction."
    },
    {
        "word": "appropriate",
        "partOfSpeech": "adj.",
        "definition": "Suitable for the purpose and circumstances."
    },
    {
        "word": "aqueduct",
        "partOfSpeech": "n.",
        "definition": "A water-conduit, particularly one for supplying a community from a distance."
    },
    {
        "word": "aqueous",
        "partOfSpeech": "adj.",
        "definition": "Of, pertaining to, or containing water."
    },
    {
        "word": "arbiter",
        "partOfSpeech": "n.",
        "definition": "One chosen or appointed, by mutual consent of parties in dispute, to decide matters."
    },
    {
        "word": "arbitrary",
        "partOfSpeech": "adj.",
        "definition": "Fixed or done capriciously."
    },
    {
        "word": "arbitrate",
        "partOfSpeech": "v.",
        "definition": "To act or give judgment as umpire."
    },
    {
        "word": "arbor",
        "partOfSpeech": "n.",
        "definition": "A tree."
    },
    {
        "word": "arboreal",
        "partOfSpeech": "adj.",
        "definition": "Of or pertaining to a tree or trees."
    },
    {
        "word": "arborescent",
        "partOfSpeech": "adj.",
        "definition": "Having the nature of a tree."
    },
    {
        "word": "arboretum",
        "partOfSpeech": "n.",
        "definition": "A botanical garden or place devoted to the cultivation of trees or shrubs."
    },
    {
        "word": "arboriculture",
        "partOfSpeech": "n.",
        "definition": "The cultivation of trees or shrubs."
    },
    {
        "word": "arcade",
        "partOfSpeech": "n.",
        "definition": "A vaulted passageway or street; a roofed passageway having shops, etc., opening from it."
    },
    {
        "word": "archaic",
        "partOfSpeech": "adj.",
        "definition": "Antiquated"
    },
    {
        "word": "archaism",
        "partOfSpeech": "n.",
        "definition": "Obsolescence."
    },
    {
        "word": "archangel",
        "partOfSpeech": "n.",
        "definition": "An angel of high rank."
    },
    {
        "word": "archbishop",
        "partOfSpeech": "n.",
        "definition": "The chief of the bishops of an ecclesiastical province in the Greek, Roman, and Anglican church."
    },
    {
        "word": "archdeacon",
        "partOfSpeech": "n.",
        "definition": "A high official administrator of the affairs of a diocese."
    },
    {
        "word": "archaeology",
        "partOfSpeech": "n.",
        "definition": "The branch of anthropology concerned with the systematic investigation of the relics of man."
    },
    {
        "word": "archetype",
        "partOfSpeech": "n.",
        "definition": "A prototype."
    },
    {
        "word": "archipelago",
        "partOfSpeech": "n.",
        "definition": "Any large body of water studded with islands, or the islands collectively themselves."
    },
    {
        "word": "ardent",
        "partOfSpeech": "adj.",
        "definition": "Burning with passion."
    },
    {
        "word": "ardor",
        "partOfSpeech": "n.",
        "definition": "Intensity of passion or affection."
    },
    {
        "word": "arid",
        "partOfSpeech": "adj.",
        "definition": "Very dry."
    },
    {
        "word": "aristocracy",
        "partOfSpeech": "n.",
        "definition": "A hereditary nobility"
    },
    {
        "word": "aristocrat",
        "partOfSpeech": "n.",
        "definition": "A hereditary noble or one nearly connected with nobility."
    },
    {
        "word": "armada",
        "partOfSpeech": "n.",
        "definition": "A fleet of war-vessels."
    },
    {
        "word": "armful",
        "partOfSpeech": "n.",
        "definition": "As much as can be held in the arm or arms."
    },
    {
        "word": "armory",
        "partOfSpeech": "n.",
        "definition": "An arsenal."
    },
    {
        "word": "aroma",
        "partOfSpeech": "n.",
        "definition": "An agreeable odor."
    },
    {
        "word": "arraign",
        "partOfSpeech": "v.",
        "definition": "To call into court, as a person indicted for crime, and demand whether he pleads guilty or not."
    },
    {
        "word": "arrange",
        "partOfSpeech": "v.",
        "definition": "To put in definite or proper order."
    },
    {
        "word": "arrangement",
        "partOfSpeech": "n.",
        "definition": "The act of putting in proper order, or the state of being put in order."
    },
    {
        "word": "arrant",
        "partOfSpeech": "adj.",
        "definition": "Notoriously bad."
    },
    {
        "word": "arrear",
        "partOfSpeech": "n.",
        "definition": "Something overdue and unpaid."
    },
    {
        "word": "arrival",
        "partOfSpeech": "n.",
        "definition": "A coming to stopping-place or destination."
    },
    {
        "word": "arrogant",
        "partOfSpeech": "adj.",
        "definition": "Unduly or excessively proud, as of wealth, station, learning, etc."
    },
    {
        "word": "arrogate",
        "partOfSpeech": "v.",
        "definition": "To take, demand, or claim, especially presumptuously or without reasons or grounds."
    },
    {
        "word": "Artesian well",
        "partOfSpeech": "n.",
        "definition": "A very deep bored well. water rises due to underground pressure"
    },
    {
        "word": "artful",
        "partOfSpeech": "adj.",
        "definition": "Characterized by craft or cunning."
    },
    {
        "word": "Arthurian",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to King Arthur, the real or legendary hero of British poetic story."
    },
    {
        "word": "artifice",
        "partOfSpeech": "n.",
        "definition": "Trickery."
    },
    {
        "word": "artless",
        "partOfSpeech": "adj.",
        "definition": "Ingenuous."
    },
    {
        "word": "ascendant",
        "partOfSpeech": "adj.",
        "definition": "Dominant."
    },
    {
        "word": "ascension",
        "partOfSpeech": "n.",
        "definition": "The act of rising."
    },
    {
        "word": "ascent",
        "partOfSpeech": "n.",
        "definition": "A rising, soaring, or climbing."
    },
    {
        "word": "ascetic",
        "partOfSpeech": "adj.",
        "definition": "Given to severe self-denial and practicing excessive abstinence and devotion."
    },
    {
        "word": "ascribe",
        "partOfSpeech": "v.",
        "definition": "To assign as a quality or attribute."
    },
    {
        "word": "asexual",
        "partOfSpeech": "adj.",
        "definition": "Having no distinct sexual organs."
    },
    {
        "word": "ashen",
        "partOfSpeech": "adj.",
        "definition": "Pale."
    },
    {
        "word": "askance",
        "partOfSpeech": "adv.",
        "definition": "With a side or indirect glance or meaning."
    },
    {
        "word": "asperity",
        "partOfSpeech": "n.",
        "definition": "Harshness or roughness of temper."
    },
    {
        "word": "aspirant",
        "partOfSpeech": "n.",
        "definition": "One who seeks earnestly, as for advancement, honors, place."
    },
    {
        "word": "aspiration",
        "partOfSpeech": "n.",
        "definition": "An earnest wish for that which is above one's present reach."
    },
    {
        "word": "aspire",
        "partOfSpeech": "v.",
        "definition": "To have an earnest desire, wish, or longing, as for something high and good, not yet attained."
    },
    {
        "word": "assailant",
        "partOfSpeech": "n.",
        "definition": "One who attacks."
    },
    {
        "word": "assassin",
        "partOfSpeech": "n.",
        "definition": "One who kills, or tries to kill, treacherously or secretly."
    },
    {
        "word": "assassinate",
        "partOfSpeech": "v.",
        "definition": "To kill, as by surprise or secret assault, especially the killing of some eminent person."
    },
    {
        "word": "assassination",
        "partOfSpeech": "n.",
        "definition": "Murderer, as by secret assault or treachery."
    },
    {
        "word": "assay",
        "partOfSpeech": "n.",
        "definition": "The chemical analysis or testing of an alloy ore."
    },
    {
        "word": "assent",
        "partOfSpeech": "v.",
        "definition": "To express agreement with a statement or matter of opinion."
    },
    {
        "word": "assess",
        "partOfSpeech": "v.",
        "definition": "To determine the amount of (a tax or other sum to be paid)."
    },
    {
        "word": "assessor",
        "partOfSpeech": "n.",
        "definition": "An officer whose duty it is to assess taxes."
    },
    {
        "word": "assets",
        "partOfSpeech": "n.",
        "definition": "pl. Property in general, regarded as applicable to the payment of debts."
    },
    {
        "word": "assiduous",
        "partOfSpeech": "adj.",
        "definition": "Diligent."
    },
    {
        "word": "assignee",
        "partOfSpeech": "n.",
        "definition": "One who is appointed to act for another in the management of certain property and interests."
    },
    {
        "word": "assimilate",
        "partOfSpeech": "v.",
        "definition": "To adapt."
    },
    {
        "word": "assonance",
        "partOfSpeech": "n.",
        "definition": "Resemblance or correspondence in sound."
    },
    {
        "word": "assonant",
        "partOfSpeech": "adj.",
        "definition": "Having resemblance of sound."
    },
    {
        "word": "assonate",
        "partOfSpeech": "v.",
        "definition": "To accord in sound, especially vowel sound."
    },
    {
        "word": "assuage",
        "partOfSpeech": "v.",
        "definition": "To cause to be less harsh, violent, or severe, as excitement, appetite, pain, or disease."
    },
    {
        "word": "astringent",
        "partOfSpeech": "adj.",
        "definition": "Harsh in disposition or character."
    },
    {
        "word": "astute",
        "partOfSpeech": "adj.",
        "definition": "Keen in discernment."
    },
    {
        "word": "atheism",
        "partOfSpeech": "n.",
        "definition": "The denial of the existence of God."
    },
    {
        "word": "athirst",
        "partOfSpeech": "adj.",
        "definition": "Wanting water."
    },
    {
        "word": "athwart",
        "partOfSpeech": "adv.",
        "definition": "From side to side."
    },
    {
        "word": "atomizer",
        "partOfSpeech": "n.",
        "definition": "An apparatus for reducing a liquid to a fine spray, as for disinfection, inhalation, etc."
    },
    {
        "word": "atone",
        "partOfSpeech": "v.",
        "definition": "To make amends for."
    },
    {
        "word": "atonement",
        "partOfSpeech": "n.",
        "definition": "Amends, reparation, or expiation made from wrong or injury."
    },
    {
        "word": "atrocious",
        "partOfSpeech": "adj.",
        "definition": "Outrageously or wantonly wicked, criminal, vile, or cruel."
    },
    {
        "word": "atrocity",
        "partOfSpeech": "n.",
        "definition": "Great cruelty or reckless wickedness."
    },
    {
        "word": "attaché",
        "partOfSpeech": "n.",
        "definition": "A subordinate member of a diplomatic emba ssy."
    },
    {
        "word": "attest",
        "partOfSpeech": "v.",
        "definition": "To certify as accurate, genuine, or true."
    },
    {
        "word": "attorney-general",
        "partOfSpeech": "n.",
        "definition": "The chief law-officer of a government."
    },
    {
        "word": "auburn",
        "partOfSpeech": "adj.",
        "definition": "Reddish-brown, said usually of the hair."
    },
    {
        "word": "audacious",
        "partOfSpeech": "adj.",
        "definition": "Fearless."
    },
    {
        "word": "audible",
        "partOfSpeech": "adj.",
        "definition": "Loud enough to be heard."
    },
    {
        "word": "audition",
        "partOfSpeech": "n.",
        "definition": "The act or sensation of hearing."
    },
    {
        "word": "auditory",
        "partOfSpeech": "adj.",
        "definition": "Of or pertaining to hearing or the organs or sense of hearing."
    },
    {
        "word": "augment",
        "partOfSpeech": "v.",
        "definition": "To make bigger."
    },
    {
        "word": "augur",
        "partOfSpeech": "v.",
        "definition": "To predict."
    },
    {
        "word": "Augustinian",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to St. Augustine, his doctrines, or the religious orders called after him."
    },
    {
        "word": "aura",
        "partOfSpeech": "n.",
        "definition": "Pervasive psychic infl uence supposed to emanate from persons"
    },
    {
        "word": "aural",
        "partOfSpeech": "adj.",
        "definition": "Of or pertaining to the ear."
    },
    {
        "word": "auricle",
        "partOfSpeech": "n.",
        "definition": "One of the two chambers of the heart which receives the blood from the veins."
    },
    {
        "word": "auricular",
        "partOfSpeech": "adj.",
        "definition": "Of or pertaining to the ear, its auricle, or the sense of hearing."
    },
    {
        "word": "auriferous",
        "partOfSpeech": "adj.",
        "definition": "Containing gold."
    },
    {
        "word": "aurora",
        "partOfSpeech": "n.",
        "definition": "A luminous phenomenon in the upper regions of the atmosphere."
    },
    {
        "word": "auspice",
        "partOfSpeech": "n.",
        "definition": "favoring, protecting, or propitious influence or guidance."
    },
    {
        "word": "austere",
        "partOfSpeech": "adj.",
        "definition": "Severely simple; unadorned."
    },
    {
        "word": "autarchy",
        "partOfSpeech": "n.",
        "definition": "Unrestricted power."
    },
    {
        "word": "authentic",
        "partOfSpeech": "adj.",
        "definition": "Of undisputed origin."
    },
    {
        "word": "authenticity",
        "partOfSpeech": "n.",
        "definition": "The state or quality of being genuine, or of the origin and authorship claimed."
    },
    {
        "word": "autobiography",
        "partOfSpeech": "n.",
        "definition": "The story of one's life written by himself."
    },
    {
        "word": "autocracy",
        "partOfSpeech": "n.",
        "definition": "Absolute government."
    },
    {
        "word": "autocrat",
        "partOfSpeech": "n.",
        "definition": "Any one who claims or wields unrestricted or undisputed authority or influence."
    },
    {
        "word": "automaton",
        "partOfSpeech": "n.",
        "definition": "Any living being whose actions are or appear to be involuntary or mechanical."
    },
    {
        "word": "autonomous",
        "partOfSpeech": "adj.",
        "definition": "Self-governing."
    },
    {
        "word": "autonomy",
        "partOfSpeech": "n.",
        "definition": "Self-government."
    },
    {
        "word": "autopsy",
        "partOfSpeech": "n.",
        "definition": "The examination of a dead body by dissection to ascertain the cause of death."
    },
    {
        "word": "autumnal",
        "partOfSpeech": "adj.",
        "definition": "Of or pertaining to autumn."
    },
    {
        "word": "auxiliary",
        "partOfSpeech": "n.",
        "definition": "One who or that which aids or helps, especially when regarded as subsidiary or accessory."
    },
    {
        "word": "avalanche",
        "partOfSpeech": "n.",
        "definition": "The fall or sliding of a mass of snow or ice down a mountain-slope, often bearing with it rock."
    },
    {
        "word": "avarice",
        "partOfSpeech": "n.",
        "definition": "Passion for getting and keeping riches."
    },
    {
        "word": "aver",
        "partOfSpeech": "v.",
        "definition": "To assert as a fact."
    },
    {
        "word": "averse",
        "partOfSpeech": "adj.",
        "definition": "Reluctant."
    },
    {
        "word": "aversion",
        "partOfSpeech": "n.",
        "definition": "A mental condition of fixed opposition to or dislike of some particular thing."
    },
    {
        "word": "avert",
        "partOfSpeech": "v.",
        "definition": "To turn away or aside."
    },
    {
        "word": "aviary",
        "partOfSpeech": "n.",
        "definition": "A spacious cage or enclosure in which live birds are kept."
    },
    {
        "word": "avidity",
        "partOfSpeech": "n.",
        "definition": "Greediness."
    },
    {
        "word": "avocation",
        "partOfSpeech": "n.",
        "definition": "Diversion."
    },
    {
        "word": "avow",
        "partOfSpeech": "v.",
        "definition": "To declare openly."
    },
    {
        "word": "awaken",
        "partOfSpeech": "v.",
        "definition": "To arouse, as emotion, interest, or the like."
    },
    {
        "word": "awry",
        "partOfSpeech": "adv. & adj.",
        "definition": "Out of the proper form, direction, or position."
    },
    {
        "word": "aye",
        "partOfSpeech": "adv.",
        "definition": "An expression of assent."
    },
    {
        "word": "azalea",
        "partOfSpeech": "n.",
        "definition": "A flowering shrub."
    },
    {
        "word": "azure",
        "partOfSpeech": "n.",
        "definition": "The color of the sky."
    },
    {
        "word": "Baconian",
        "partOfSpeech": "adj.",
        "definition": "Of or pertaining to Lord Bacon or his system of philosophy."
    },
    {
        "word": "bacterium",
        "partOfSpeech": "n.",
        "definition": "A microbe."
    },
    {
        "word": "badger",
        "partOfSpeech": "v.",
        "definition": "To pester."
    },
    {
        "word": "baffle",
        "partOfSpeech": "v.",
        "definition": "To foil or frustrate."
    },
    {
        "word": "bailiff",
        "partOfSpeech": "n.",
        "definition": "An officer of court having custody of prisoners under arraignment."
    },
    {
        "word": "baize",
        "partOfSpeech": "n.",
        "definition": "A single-colored napped woolen fabric used for table-covers, curtains, etc."
    },
    {
        "word": "bale",
        "partOfSpeech": "n.",
        "definition": "A large package prepared for transportation or storage."
    },
    {
        "word": "baleful",
        "partOfSpeech": "adj.",
        "definition": "Malignant."
    },
    {
        "word": "ballad",
        "partOfSpeech": "n.",
        "definition": "Any popular narrative poem, often with epic subject and usually in lyric form."
    },
    {
        "word": "balsam",
        "partOfSpeech": "n.",
        "definition": "A medical preparation, aromatic and oily, used for healing."
    },
    {
        "word": "banal",
        "partOfSpeech": "adj.",
        "definition": "Commonplace."
    },
    {
        "word": "barcarole",
        "partOfSpeech": "n.",
        "definition": "A boat-song of Venetian gondoliers. barograph n . An instrument that registers graphically and continuously the atmospheric pressure."
    },
    {
        "word": "barometer",
        "partOfSpeech": "n.",
        "definition": "An instrument for indicating the atmospheric pressure per unit of surface."
    },
    {
        "word": "barring",
        "partOfSpeech": "prep.",
        "definition": "Apart from."
    },
    {
        "word": "baritone",
        "partOfSpeech": "adj.",
        "definition": "Having a register higher than bass and lower than tenor."
    },
    {
        "word": "bask",
        "partOfSpeech": "v.",
        "definition": "To make warm by genial heat."
    },
    {
        "word": "bass",
        "partOfSpeech": "adj.",
        "definition": "Low in tone or compass."
    },
    {
        "word": "baste",
        "partOfSpeech": "v.",
        "definition": "To cover with melted fat, gravy, while cooking."
    },
    {
        "word": "baton",
        "partOfSpeech": "n.",
        "definition": "An official staff borne either as a weapon or as an emblem of authority or privilege."
    },
    {
        "word": "battalion",
        "partOfSpeech": "n.",
        "definition": "A body of infantry composed of two or more companies, forming a part of a regiment."
    },
    {
        "word": "batten",
        "partOfSpeech": "n.",
        "definition": "A narrow strip of wood."
    },
    {
        "word": "batter",
        "partOfSpeech": "n.",
        "definition": "A thick liquid mixture of two or more materials beaten together, to be used in cookery."
    },
    {
        "word": "bauble",
        "partOfSpeech": "n.",
        "definition": "A trinket."
    },
    {
        "word": "bawl",
        "partOfSpeech": "v.",
        "definition": "To proclaim by outcry."
    },
    {
        "word": "beatify",
        "partOfSpeech": "v.",
        "definition": "To make supremely happy."
    },
    {
        "word": "beatitude",
        "partOfSpeech": "n.",
        "definition": "Any state of great happiness."
    },
    {
        "word": "beau",
        "partOfSpeech": "n.",
        "definition": "An escort or lover."
    },
    {
        "word": "becalm",
        "partOfSpeech": "v.",
        "definition": "To make quiet."
    },
    {
        "word": "beck",
        "partOfSpeech": "v.",
        "definition": "To give a signal to, by nod or gesture."
    },
    {
        "word": "bedaub",
        "partOfSpeech": "v.",
        "definition": "To smear over, as with something oily or sticky."
    },
    {
        "word": "bedeck",
        "partOfSpeech": "v.",
        "definition": "To cover with ornament."
    },
    {
        "word": "bedlam",
        "partOfSpeech": "n.",
        "definition": "Madhouse."
    },
    {
        "word": "befog",
        "partOfSpeech": "v.",
        "definition": "To confuse."
    },
    {
        "word": "befriend",
        "partOfSpeech": "v.",
        "definition": "To be a friend to, especially when in need."
    },
    {
        "word": "beget",
        "partOfSpeech": "v.",
        "definition": "To produce by sexual generation."
    },
    {
        "word": "begrudge",
        "partOfSpeech": "v.",
        "definition": "To envy one of the possession of."
    },
    {
        "word": "belate",
        "partOfSpeech": "v.",
        "definition": "To delay past the proper hour."
    },
    {
        "word": "belay",
        "partOfSpeech": "v.",
        "definition": "To make fast, as a rope, by winding round a cleat."
    },
    {
        "word": "belie",
        "partOfSpeech": "v.",
        "definition": "To misrepresent."
    },
    {
        "word": "believe",
        "partOfSpeech": "v.",
        "definition": "To accept as true on the testimony or authority of others."
    },
    {
        "word": "belittle",
        "partOfSpeech": "v.",
        "definition": "To disparage."
    },
    {
        "word": "belle",
        "partOfSpeech": "n.",
        "definition": "A woman who is a center of attraction because of her beauty, accomplishments, etc."
    },
    {
        "word": "bellicose",
        "partOfSpeech": "adj.",
        "definition": "Warlike."
    },
    {
        "word": "belligerent",
        "partOfSpeech": "adj.",
        "definition": "Manifesting a warlike spirit."
    },
    {
        "word": "bemoan",
        "partOfSpeech": "v.",
        "definition": "To lament"
    },
    {
        "word": "benediction",
        "partOfSpeech": "n.",
        "definition": "a solemn invocation of the divine blessing."
    },
    {
        "word": "benefactor",
        "partOfSpeech": "n.",
        "definition": "A doer of kindly and charitable acts."
    },
    {
        "word": "benefice",
        "partOfSpeech": "n.",
        "definition": "A church office endowed with funds or property for the maintenance of divine service."
    },
    {
        "word": "beneficent",
        "partOfSpeech": "adj.",
        "definition": "Characterized by charity and kindness."
    },
    {
        "word": "beneficial",
        "partOfSpeech": "adj.",
        "definition": "Helpful."
    },
    {
        "word": "beneficiary",
        "partOfSpeech": "n.",
        "definition": "One who is lawfully entitled to the profits and proceeds of an estate or property."
    },
    {
        "word": "benefit",
        "partOfSpeech": "n.",
        "definition": "Helpful result."
    },
    {
        "word": "benevolence",
        "partOfSpeech": "n.",
        "definition": "Any act of kindness or well-doing."
    },
    {
        "word": "benevolent",
        "partOfSpeech": "adj.",
        "definition": "Loving others and actively desirous of their well-being."
    },
    {
        "word": "benign",
        "partOfSpeech": "adj.",
        "definition": "Good and kind of heart."
    },
    {
        "word": "benignant",
        "partOfSpeech": "adj.",
        "definition": "Benevolent in feeling, character, or aspect."
    },
    {
        "word": "benignity",
        "partOfSpeech": "n.",
        "definition": "Kindness of feeling, disposition, or manner."
    },
    {
        "word": "benison",
        "partOfSpeech": "n.",
        "definition": "Blessing."
    },
    {
        "word": "bequeath",
        "partOfSpeech": "v.",
        "definition": "To give by will."
    },
    {
        "word": "bereave",
        "partOfSpeech": "v.",
        "definition": "To make desolate with loneliness and grief."
    },
    {
        "word": "berth",
        "partOfSpeech": "n.",
        "definition": "A bunk or bed in a vessel, sleeping-car, etc."
    },
    {
        "word": "beseech",
        "partOfSpeech": "v.",
        "definition": "To implore."
    },
    {
        "word": "beset",
        "partOfSpeech": "v.",
        "definition": "To attack on all sides."
    },
    {
        "word": "besmear",
        "partOfSpeech": "v.",
        "definition": "To smear over, as with any oily or sticky substance."
    },
    {
        "word": "bestial",
        "partOfSpeech": "adj.",
        "definition": "Animal."
    },
    {
        "word": "bestrew",
        "partOfSpeech": "v.",
        "definition": "To sprinkle or cover with things strewn."
    },
    {
        "word": "bestride",
        "partOfSpeech": "v.",
        "definition": "To get or sit upon astride, as a horse."
    },
    {
        "word": "bethink",
        "partOfSpeech": "v.",
        "definition": "To remind oneself."
    },
    {
        "word": "betide",
        "partOfSpeech": "v.",
        "definition": "To happen to or befall."
    },
    {
        "word": "betimes",
        "partOfSpeech": "adv.",
        "definition": "In good season or time."
    },
    {
        "word": "betroth",
        "partOfSpeech": "v.",
        "definition": "To engage to marry."
    },
    {
        "word": "betrothal",
        "partOfSpeech": "n.",
        "definition": "Engagement to marry."
    },
    {
        "word": "bevel",
        "partOfSpeech": "n.",
        "definition": "Any inclination of two surfaces other than 90 degrees."
    },
    {
        "word": "bewilder",
        "partOfSpeech": "v.",
        "definition": "To confuse the perceptions or judgment of."
    },
    {
        "word": "bibliomania",
        "partOfSpeech": "n.",
        "definition": "The passion for collecting books."
    },
    {
        "word": "bibliography",
        "partOfSpeech": "n.",
        "definition": "A list of the words of an author, or the literature bearing on a particular subject."
    },
    {
        "word": "bibliophile",
        "partOfSpeech": "n.",
        "definition": "One who loves books."
    },
    {
        "word": "bibulous",
        "partOfSpeech": "adj.",
        "definition": "Fond of drinking."
    },
    {
        "word": "bide",
        "partOfSpeech": "v.",
        "definition": "To await."
    },
    {
        "word": "biennial",
        "partOfSpeech": "n.",
        "definition": "A plant that produces leaves and roots the first year and flowers and fruit the second."
    },
    {
        "word": "bier",
        "partOfSpeech": "n.",
        "definition": "A horizontal framework with two handles at each end for carrying a corpse to the grave."
    },
    {
        "word": "bigamist",
        "partOfSpeech": "n.",
        "definition": "One who has two spouses at the same time."
    },
    {
        "word": "bigamy",
        "partOfSpeech": "n.",
        "definition": "The crime of marrying any other person while having a legal spouse living."
    },
    {
        "word": "bight",
        "partOfSpeech": "n.",
        "definition": "A slightly receding bay between headlands, formed by a long curve of a coast-line."
    },
    {
        "word": "bilateral",
        "partOfSpeech": "adj.",
        "definition": "Two-sided."
    },
    {
        "word": "bilingual",
        "partOfSpeech": "adj.",
        "definition": "Speaking two languages."
    },
    {
        "word": "biograph",
        "partOfSpeech": "n.",
        "definition": "A bibliographical sketch or notice."
    },
    {
        "word": "biography",
        "partOfSpeech": "n.",
        "definition": "A written account of one's life, actions, and character."
    },
    {
        "word": "biology",
        "partOfSpeech": "n.",
        "definition": "The science of life or living organisms."
    },
    {
        "word": "biped",
        "partOfSpeech": "n.",
        "definition": "An animal having two feet."
    },
    {
        "word": "birthright",
        "partOfSpeech": "n.",
        "definition": "A privilege or possession into which one is born."
    },
    {
        "word": "bitterness",
        "partOfSpeech": "n.",
        "definition": "Acridity, as to the taste."
    },
    {
        "word": "blasé",
        "partOfSpeech": "adj.",
        "definition": "Sated with pleasure."
    },
    {
        "word": "blaspheme",
        "partOfSpeech": "v.",
        "definition": "To indulge in profane oaths."
    },
    {
        "word": "blatant",
        "partOfSpeech": "adj.",
        "definition": "Noisily or offensively loud or clamorous."
    },
    {
        "word": "blaze",
        "partOfSpeech": "n.",
        "definition": "A vivid glowing flame."
    },
    {
        "word": "blazon",
        "partOfSpeech": "v.",
        "definition": "To make widely or generally known."
    },
    {
        "word": "bleak",
        "partOfSpeech": "adj.",
        "definition": "Desolate."
    },
    {
        "word": "blemish",
        "partOfSpeech": "n.",
        "definition": "A mark that mars beauty."
    },
    {
        "word": "blithe",
        "partOfSpeech": "adj.",
        "definition": "Joyous."
    },
    {
        "word": "blithesome",
        "partOfSpeech": "adj.",
        "definition": "Cheerful."
    },
    {
        "word": "blockade",
        "partOfSpeech": "n.",
        "definition": "The shutting up of a town, a frontier, or a line of coast by hostile forces."
    },
    {
        "word": "boatswain",
        "partOfSpeech": "n.",
        "definition": "A subordinate officer of a vessel, who has general charge of the rigging, anchors, etc."
    },
    {
        "word": "bodice",
        "partOfSpeech": "n.",
        "definition": "A women's ornamental corset-shaped laced waist."
    },
    {
        "word": "bodily",
        "partOfSpeech": "adj.",
        "definition": "Corporeal."
    },
    {
        "word": "boisterous",
        "partOfSpeech": "adj.",
        "definition": "Unchecked merriment or animal spirits."
    },
    {
        "word": "bole",
        "partOfSpeech": "n.",
        "definition": "The trunk or body of a tree."
    },
    {
        "word": "bolero",
        "partOfSpeech": "n.",
        "definition": "A Spanish dance, illustrative of the passion of love, accom panied by caste nets and singing."
    },
    {
        "word": "boll",
        "partOfSpeech": "n.",
        "definition": "A round pod or seed-capsule, as a flax or cotton."
    },
    {
        "word": "bolster",
        "partOfSpeech": "v.",
        "definition": "To support, as something wrong."
    },
    {
        "word": "bomb",
        "partOfSpeech": "n.",
        "definition": "A hollow projectile containing an explosive material."
    },
    {
        "word": "bombard",
        "partOfSpeech": "v.",
        "definition": "To assail with any missile or with abusive speech."
    },
    {
        "word": "bombardier",
        "partOfSpeech": "n.",
        "definition": "A person who has charge of mortars, bombs, and shells."
    },
    {
        "word": "bombast",
        "partOfSpeech": "n.",
        "definition": "Inflated or extravagant language, especially on unimportant subjects."
    },
    {
        "word": "boorish",
        "partOfSpeech": "adj.",
        "definition": "Rude."
    },
    {
        "word": "bore",
        "partOfSpeech": "v.",
        "definition": "To weary by tediousness or dullness."
    },
    {
        "word": "borough",
        "partOfSpeech": "n.",
        "definition": "An incorporated village or town."
    },
    {
        "word": "bosom",
        "partOfSpeech": "n.",
        "definition": "The breast or the upper front of the thorax of a human being, especially of a woman."
    },
    {
        "word": "botanical",
        "partOfSpeech": "adj.",
        "definition": "Connected with the study or cultivation of plants."
    },
    {
        "word": "botanize",
        "partOfSpeech": "v.",
        "definition": "To study plant-life."
    },
    {
        "word": "botany",
        "partOfSpeech": "n.",
        "definition": "The science that treats of plants."
    },
    {
        "word": "bountiful",
        "partOfSpeech": "adj.",
        "definition": "Showing abundance."
    },
    {
        "word": "Bowdlerize",
        "partOfSpeech": "v.",
        "definition": "To expurgate in editing (a literary composition) by omitting words or passages."
    },
    {
        "word": "bowler",
        "partOfSpeech": "n.",
        "definition": "In cricket, the player who delivers the ball."
    },
    {
        "word": "boycott",
        "partOfSpeech": "v.",
        "definition": "To place the products or merchandise of under a ban."
    },
    {
        "word": "brae",
        "partOfSpeech": "n.",
        "definition": "Hillside."
    },
    {
        "word": "braggart",
        "partOfSpeech": "n.",
        "definition": "A vain boaster."
    },
    {
        "word": "brandish",
        "partOfSpeech": "v.",
        "definition": "To wave, shake, or flourish triumphantly or defiantly, as a sword or spear."
    },
    {
        "word": "bravado",
        "partOfSpeech": "n.",
        "definition": "An aggressive display of boldness."
    },
    {
        "word": "bravo",
        "partOfSpeech": "interj.",
        "definition": "Well done."
    },
    {
        "word": "bray",
        "partOfSpeech": "n.",
        "definition": "A loud harsh sound, as the cry of an ass or the blast of a horn."
    },
    {
        "word": "braze",
        "partOfSpeech": "v.",
        "definition": "To make of or ornament with brass."
    },
    {
        "word": "brazier",
        "partOfSpeech": "n.",
        "definition": "An open pan or basin for holding live coals."
    },
    {
        "word": "breach",
        "partOfSpeech": "n.",
        "definition": "The violation of official duty, lawful right, or a legal obligation."
    },
    {
        "word": "breaker",
        "partOfSpeech": "n.",
        "definition": "One who trains horses, dogs, etc."
    },
    {
        "word": "breech",
        "partOfSpeech": "n.",
        "definition": "The buttocks."
    },
    {
        "word": "brethren",
        "partOfSpeech": "n.",
        "definition": "pl. Members of a brotherhood, gild, profession, association, or the like."
    },
    {
        "word": "brevity",
        "partOfSpeech": "n.",
        "definition": "Shortness of duration."
    },
    {
        "word": "bric-a-brac",
        "partOfSpeech": "n.",
        "definition": "Objects of curiosity or for decoration."
    },
    {
        "word": "bridle",
        "partOfSpeech": "n.",
        "definition": "The head-harness of a horse consisting of a head-stall, a bit, and the reins."
    },
    {
        "word": "brigade",
        "partOfSpeech": "n.",
        "definition": "A body of troops consisting of two or more regiments."
    },
    {
        "word": "brigadier",
        "partOfSpeech": "n.",
        "definition": "General officer who commands a brigade, ranking between a colonel and a major-general."
    },
    {
        "word": "brigand",
        "partOfSpeech": "n.",
        "definition": "One who lives by robbery and plunder."
    },
    {
        "word": "brimstone",
        "partOfSpeech": "n.",
        "definition": "Sulfur."
    },
    {
        "word": "brine",
        "partOfSpeech": "n.",
        "definition": "Water saturated with salt."
    },
    {
        "word": "bristle",
        "partOfSpeech": "n.",
        "definition": "One of the coarse, stiff hairs of swine: used in brush-making, etc."
    },
    {
        "word": "Britannia",
        "partOfSpeech": "n.",
        "definition": "The United Kingdom of Great Britain."
    },
    {
        "word": "Briticism",
        "partOfSpeech": "n.",
        "definition": "A word, idiom, or phrase characteristic of Great Britain or the British."
    },
    {
        "word": "brittle",
        "partOfSpeech": "adj.",
        "definition": "Fragile."
    },
    {
        "word": "broach",
        "partOfSpeech": "v.",
        "definition": "To mention, for the first time."
    },
    {
        "word": "broadcast",
        "partOfSpeech": "adj.",
        "definition": "Disseminated far and wide."
    },
    {
        "word": "brogan",
        "partOfSpeech": "n.",
        "definition": "A coarse, heavy shoe."
    },
    {
        "word": "brogue",
        "partOfSpeech": "n.",
        "definition": "Any dialectic pronunciation of English, especially that of the Irish people."
    },
    {
        "word": "brokerage",
        "partOfSpeech": "n.",
        "definition": "The business of making sales and purchases for a commission; a broker."
    },
    {
        "word": "bromine",
        "partOfSpeech": "n.",
        "definition": "A dark reddish-brown, non-metallic liquid element with a suffocating odor."
    },
    {
        "word": "bronchitis",
        "partOfSpeech": "n.",
        "definition": "Inflammation of the bronchial tubes."
    },
    {
        "word": "bronchus",
        "partOfSpeech": "n.",
        "definition": "Either of the two subdivisions of the trachea conveying air into the lungs."
    },
    {
        "word": "brooch",
        "partOfSpeech": "n.",
        "definition": "An article of jewelry fastened by a hinged pin and hook on the underside."
    },
    {
        "word": "brotherhood",
        "partOfSpeech": "n.",
        "definition": "Spiritual or social fellowship or solidarity."
    },
    {
        "word": "browbeat",
        "partOfSpeech": "v.",
        "definition": "To overwhelm, or attempt to do so, by stern, haughty, or rude address or manner."
    },
    {
        "word": "brusque",
        "partOfSpeech": "adj.",
        "definition": "Somewhat rough or rude in manner or speech."
    },
    {
        "word": "buffoon",
        "partOfSpeech": "n.",
        "definition": "A clown."
    },
    {
        "word": "buffoonery",
        "partOfSpeech": "n.",
        "definition": "Low drollery, coarse jokes, etc."
    },
    {
        "word": "bulbous",
        "partOfSpeech": "adj.",
        "definition": "Of, or pertaining to, or like a bulb."
    },
    {
        "word": "bullock",
        "partOfSpeech": "n.",
        "definition": "An ox."
    },
    {
        "word": "bulrush",
        "partOfSpeech": "n.",
        "definition": "Any one of various tall rush-like plants growing in damp ground or water."
    },
    {
        "word": "bulwark",
        "partOfSpeech": "n.",
        "definition": "Anything that gives security or defense."
    },
    {
        "word": "bumper",
        "partOfSpeech": "n.",
        "definition": "A cup or glass filled to the brim, especially one to be drunk as a toast or health."
    },
    {
        "word": "bumptious",
        "partOfSpeech": "adj.",
        "definition": "Full of offensive and aggressive self-conceit."
    },
    {
        "word": "bungle",
        "partOfSpeech": "v.",
        "definition": "To execute clumsily."
    },
    {
        "word": "buoyancy",
        "partOfSpeech": "n.",
        "definition": "Power or tendency to float on or in a liquid or gas."
    },
    {
        "word": "buoyant",
        "partOfSpeech": "adj.",
        "definition": "Having the power or tendency to float or keep afloat."
    },
    {
        "word": "bureau",
        "partOfSpeech": "n.",
        "definition": "A chest of drawers for clothing, etc."
    },
    {
        "word": "bureaucracy",
        "partOfSpeech": "n.",
        "definition": "Government by departments of men transacting particular branches of public business. burgess n . In colonial times, a member of the lower house of the legislature of Maryland o r Virginia."
    },
    {
        "word": "burgher",
        "partOfSpeech": "n.",
        "definition": "An inhabitant, citizen or freeman of a borough burgh, or corporate town."
    },
    {
        "word": "burnish",
        "partOfSpeech": "v.",
        "definition": "To make brilliant or shining."
    },
    {
        "word": "bursar",
        "partOfSpeech": "n.",
        "definition": "A treasurer."
    },
    {
        "word": "bustle",
        "partOfSpeech": "v.",
        "definition": "To hurry."
    },
    {
        "word": "butt",
        "partOfSpeech": "v.",
        "definition": "To strike with or as with the head, or horns."
    },
    {
        "word": "butte",
        "partOfSpeech": "n.",
        "definition": "A conspicuous hill, low mountain, or natural turret, generally isolated."
    },
    {
        "word": "buttress",
        "partOfSpeech": "n.",
        "definition": "Any support or prop."
    },
    {
        "word": "by-law",
        "partOfSpeech": "n.",
        "definition": "A rule or law adopted by an association, a corporation, or the like."
    },
    {
        "word": "cabal",
        "partOfSpeech": "n.",
        "definition": "A number of persons secretly united for effecting by intrigue some private purpose."
    },
    {
        "word": "cabalism",
        "partOfSpeech": "n.",
        "definition": "Superstitious devotion to one's religion."
    },
    {
        "word": "cabinet",
        "partOfSpeech": "n.",
        "definition": "The body of men constituting the official advisors of the executive head of a nation."
    },
    {
        "word": "cacophony",
        "partOfSpeech": "n.",
        "definition": "A disagreeable, harsh, or discordant sound or combination of sounds or tones."
    },
    {
        "word": "cadaverous",
        "partOfSpeech": "adj.",
        "definition": "Resembling a corpse."
    },
    {
        "word": "cadence",
        "partOfSpeech": "n.",
        "definition": "Rhythmical or measured flow or movement, as in poetry or the time and pace of marching troops."
    },
    {
        "word": "cadenza",
        "partOfSpeech": "n.",
        "definition": "An embellishment or flourish, prepared or improvised, for a solo voice or instrument."
    },
    {
        "word": "caitiff",
        "partOfSpeech": "adj.",
        "definition": "Cowardly."
    },
    {
        "word": "cajole",
        "partOfSpeech": "v.",
        "definition": "To impose on or dupe by flattering speech."
    },
    {
        "word": "cajolery",
        "partOfSpeech": "n.",
        "definition": "Delusive speech."
    },
    {
        "word": "calculable",
        "partOfSpeech": "adj.",
        "definition": "That may be estimated by reckoning."
    },
    {
        "word": "calculus",
        "partOfSpeech": "n.",
        "definition": "A concretion formed in various parts of the body resembling a pebble in hardness."
    },
    {
        "word": "callosity",
        "partOfSpeech": "n.",
        "definition": "The state of being hard and insensible."
    },
    {
        "word": "callow",
        "partOfSpeech": "adj.",
        "definition": "Without experience of the world."
    },
    {
        "word": "calorie",
        "partOfSpeech": "n.",
        "definition": "Amount of heat needed to raise the temperature of 1 kilogram of water 1 degree centigrade."
    },
    {
        "word": "calumny",
        "partOfSpeech": "n.",
        "definition": "Slander."
    },
    {
        "word": "Calvary",
        "partOfSpeech": "n.",
        "definition": "The place where Christ was crucified."
    },
    {
        "word": "Calvinism",
        "partOfSpeech": "n.",
        "definition": "The system of doctrine t aught by John Calvin."
    },
    {
        "word": "Calvinize",
        "partOfSpeech": "v.",
        "definition": "To teach or imbue with the doctrines of Calvinism."
    },
    {
        "word": "came",
        "partOfSpeech": "n.",
        "definition": "A leaden sash-bar or grooved strip for fastening panes in stained-glass windows."
    },
    {
        "word": "cameo",
        "partOfSpeech": "n.",
        "definition": "Any small engraved or carved work in relief."
    },
    {
        "word": "campaign",
        "partOfSpeech": "n.",
        "definition": "A complete series of connected military operations."
    },
    {
        "word": "Canaanite",
        "partOfSpeech": "n.",
        "definition": "A member of one of the three tribes that dwelt in the land of Canaan, or western Palestine."
    },
    {
        "word": "canary",
        "partOfSpeech": "adj.",
        "definition": "Of a bright but delicate yellow."
    },
    {
        "word": "candid",
        "partOfSpeech": "adj.",
        "definition": "Straightforward."
    },
    {
        "word": "candor",
        "partOfSpeech": "n.",
        "definition": "The quality of frankness or outspokenness."
    },
    {
        "word": "canine",
        "partOfSpeech": "adj.",
        "definition": "Characteristic of a dog."
    },
    {
        "word": "canon",
        "partOfSpeech": "n.",
        "definition": "Any rule or law."
    },
    {
        "word": "cant",
        "partOfSpeech": "v.",
        "definition": "To talk in a singsong, preaching tone with affected solemnity."
    },
    {
        "word": "cantata",
        "partOfSpeech": "n.",
        "definition": "A choral composition."
    },
    {
        "word": "canto",
        "partOfSpeech": "n.",
        "definition": "One of the divisions of an extended poem."
    },
    {
        "word": "cantonment",
        "partOfSpeech": "n.",
        "definition": "The part of the town or district in which the troops are quartered."
    },
    {
        "word": "capacious",
        "partOfSpeech": "adj.",
        "definition": "Roomy."
    },
    {
        "word": "capillary",
        "partOfSpeech": "n.",
        "definition": "A minute vessel having walls composed of a single layer of cells."
    },
    {
        "word": "capitulate",
        "partOfSpeech": "v.",
        "definition": "To surrender or stipulate terms."
    },
    {
        "word": "caprice",
        "partOfSpeech": "n.",
        "definition": "A whim."
    },
    {
        "word": "caption",
        "partOfSpeech": "n.",
        "definition": "A heading, as of a chapter, section, document, etc."
    },
    {
        "word": "captious",
        "partOfSpeech": "adj.",
        "definition": "Hypercritical."
    },
    {
        "word": "captivate",
        "partOfSpeech": "v.",
        "definition": "To fascinate, as by excellence. eloquence, or beauty."
    },
    {
        "word": "carcass",
        "partOfSpeech": "n.",
        "definition": "The dead body of an animal."
    },
    {
        "word": "cardiac",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the heart."
    },
    {
        "word": "cardinal",
        "partOfSpeech": "adj.",
        "definition": "Of prime or special importance."
    },
    {
        "word": "caret",
        "partOfSpeech": "n.",
        "definition": "A sign (^) placed below a line, indicating where omitted words, etc., should be inserted."
    },
    {
        "word": "caricature",
        "partOfSpeech": "n.",
        "definition": "a picture or description in which natural characteristics are exaggerated or distorted."
    },
    {
        "word": "carnage",
        "partOfSpeech": "n.",
        "definition": "Massacre."
    },
    {
        "word": "carnal",
        "partOfSpeech": "adj.",
        "definition": "Sensual."
    },
    {
        "word": "carnivorous",
        "partOfSpeech": "adj.",
        "definition": "Eating or living on flesh."
    },
    {
        "word": "carouse",
        "partOfSpeech": "v.",
        "definition": "To drink deeply and in boisterous or jovial manner."
    },
    {
        "word": "carrion",
        "partOfSpeech": "n.",
        "definition": "Dead and putrefying flesh."
    },
    {
        "word": "cartilage",
        "partOfSpeech": "n.",
        "definition": "An elastic animal tissue of firm consistence."
    },
    {
        "word": "cartridge",
        "partOfSpeech": "n.",
        "definition": "A charge for a firearm, or for blasting."
    },
    {
        "word": "caste",
        "partOfSpeech": "n.",
        "definition": "The division of society on artificial grounds."
    },
    {
        "word": "castigate",
        "partOfSpeech": "v.",
        "definition": "To punish."
    },
    {
        "word": "casual",
        "partOfSpeech": "adj.",
        "definition": "Accidental, by chance."
    },
    {
        "word": "casualty",
        "partOfSpeech": "n.",
        "definition": "A fatal or serious accident or disaster."
    },
    {
        "word": "cataclysm",
        "partOfSpeech": "n.",
        "definition": "Any overwhelming flood of water."
    },
    {
        "word": "cataract",
        "partOfSpeech": "n.",
        "definition": "Opacity of the lens of the eye resulting in complete or partial blindness."
    },
    {
        "word": "catastrophe",
        "partOfSpeech": "n.",
        "definition": "Any great and sudden misfortune or calamity."
    },
    {
        "word": "cathode",
        "partOfSpeech": "n.",
        "definition": "The negative pole or electrode of a galvanic battery."
    },
    {
        "word": "Catholicism",
        "partOfSpeech": "n.",
        "definition": "The system, doctrine, and practice of the Roman Catholic Church."
    },
    {
        "word": "catholicity",
        "partOfSpeech": "n.",
        "definition": "Universal prevalence or acceptance."
    },
    {
        "word": "cat-o-nine-tails",
        "partOfSpeech": "n.",
        "definition": "An instrument consisting of nine pieces of cord, formerly used for flogging in the army and navy."
    },
    {
        "word": "caucus",
        "partOfSpeech": "n.",
        "definition": "A private meeting of members of a political party to select candidates."
    },
    {
        "word": "causal",
        "partOfSpeech": "adj.",
        "definition": "Indicating or expressing a cause."
    },
    {
        "word": "caustic",
        "partOfSpeech": "adj.",
        "definition": "Sarcastic and severe."
    },
    {
        "word": "cauterize",
        "partOfSpeech": "v.",
        "definition": "To burn or sear as with a heated iron."
    },
    {
        "word": "cede",
        "partOfSpeech": "v.",
        "definition": "To pass title to."
    },
    {
        "word": "censor",
        "partOfSpeech": "n.",
        "definition": "An official examiner of manuscripts empowered to prohibit their publication."
    },
    {
        "word": "censorious",
        "partOfSpeech": "adj.",
        "definition": "Judging severely or harshly."
    },
    {
        "word": "census",
        "partOfSpeech": "n.",
        "definition": "An official numbering of the people of a country or district."
    },
    {
        "word": "centenary",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to a hundred years or a period of a hundred years."
    },
    {
        "word": "centiliter",
        "partOfSpeech": "n.",
        "definition": "A hundredth of a liter."
    },
    {
        "word": "centimeter",
        "partOfSpeech": "n.",
        "definition": "A length of one hundredth of a meter."
    },
    {
        "word": "centurion",
        "partOfSpeech": "n.",
        "definition": "A captain of a company of one hundred infantry in the ancient Roman army."
    },
    {
        "word": "cereal",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to edible grain or farinaceous seeds."
    },
    {
        "word": "ceremonial",
        "partOfSpeech": "adj.",
        "definition": "Characterized by outward form or ceremony."
    },
    {
        "word": "ceremonious",
        "partOfSpeech": "adj.",
        "definition": "Observant of ritual."
    },
    {
        "word": "cessation",
        "partOfSpeech": "n.",
        "definition": "Discontinuance, as of action or motion."
    },
    {
        "word": "cession",
        "partOfSpeech": "n.",
        "definition": "Surrender, as of possessions or rights."
    },
    {
        "word": "chagrin",
        "partOfSpeech": "n.",
        "definition": "Keen vexation, annoyance, or mortification, as at one's failures or errors."
    },
    {
        "word": "chameleon",
        "partOfSpeech": "adj.",
        "definition": "Changeable in appearance."
    },
    {
        "word": "chancery",
        "partOfSpeech": "n.",
        "definition": "A court of equity, as distinguished from a common-law court."
    },
    {
        "word": "chaos",
        "partOfSpeech": "n.",
        "definition": "Any condition of which the elements or parts are in utter disorder and confusion."
    },
    {
        "word": "characteristic",
        "partOfSpeech": "n.",
        "definition": "A distinctive feature."
    },
    {
        "word": "characterize",
        "partOfSpeech": "v.",
        "definition": "To describe by distinctive marks or peculiarities."
    },
    {
        "word": "charlatan",
        "partOfSpeech": "n.",
        "definition": "A quack."
    },
    {
        "word": "chasm",
        "partOfSpeech": "n.",
        "definition": "A yawning hollow, as in the earth's surface."
    },
    {
        "word": "chasten",
        "partOfSpeech": "v.",
        "definition": "To purify by affliction."
    },
    {
        "word": "chastise",
        "partOfSpeech": "v.",
        "definition": "To subject to punitive measures."
    },
    {
        "word": "chastity",
        "partOfSpeech": "n.",
        "definition": "Sexual or moral purity."
    },
    {
        "word": "chateau",
        "partOfSpeech": "n.",
        "definition": "A castle or manor-house."
    },
    {
        "word": "chattel",
        "partOfSpeech": "n.",
        "definition": "Any article of personal property."
    },
    {
        "word": "check",
        "partOfSpeech": "v.",
        "definition": "To hold back."
    },
    {
        "word": "chiffon",
        "partOfSpeech": "n.",
        "definition": "A very thin gauze used for trimmings, evening dress, etc."
    },
    {
        "word": "chivalry",
        "partOfSpeech": "n.",
        "definition": "The knightly system of f eudal times with its code, usages and practices."
    },
    {
        "word": "cholera",
        "partOfSpeech": "n.",
        "definition": "An acute epidemic disease."
    },
    {
        "word": "choleric",
        "partOfSpeech": "adj.",
        "definition": "Easily provoked to anger."
    },
    {
        "word": "choral",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to, intended for, or performed by a chorus or choir."
    },
    {
        "word": "Christ",
        "partOfSpeech": "n.",
        "definition": "A title of Jesus"
    },
    {
        "word": "christen",
        "partOfSpeech": "v.",
        "definition": "To name in baptism."
    },
    {
        "word": "Christendom",
        "partOfSpeech": "n.",
        "definition": "That part of the world where Christianity is generally professed."
    },
    {
        "word": "chromatic",
        "partOfSpeech": "adj.",
        "definition": "Belonging, relating to, or abounding in color."
    },
    {
        "word": "chronology",
        "partOfSpeech": "n.",
        "definition": "The science that treats of computation of time or of investigation and arrangement of events."
    },
    {
        "word": "chronometer",
        "partOfSpeech": "n.",
        "definition": "A portable timekeeper of the highest attainable precision."
    },
    {
        "word": "cipher",
        "partOfSpeech": "v.",
        "definition": "To calculate arithmetically. (also a noun meaning zero or nothing)"
    },
    {
        "word": "circulate",
        "partOfSpeech": "v.",
        "definition": "To disseminate."
    },
    {
        "word": "circumference",
        "partOfSpeech": "n.",
        "definition": "The boundary-line of a circle."
    },
    {
        "word": "circumlocution",
        "partOfSpeech": "n.",
        "definition": "Indirect or roundabout expression."
    },
    {
        "word": "circumnavigate",
        "partOfSpeech": "v.",
        "definition": "To sail quite around."
    },
    {
        "word": "circumscribe",
        "partOfSpeech": "v.",
        "definition": "To confine within bounds."
    },
    {
        "word": "circumspect",
        "partOfSpeech": "adj.",
        "definition": "Showing watchfulness, caution, or careful consideration."
    },
    {
        "word": "citadel",
        "partOfSpeech": "n.",
        "definition": "Any strong fortress."
    },
    {
        "word": "cite",
        "partOfSpeech": "v.",
        "definition": "To refer to specifically."
    },
    {
        "word": "claimant",
        "partOfSpeech": "n.",
        "definition": "One who makes a claim or demand, as of right."
    },
    {
        "word": "clairvoyance",
        "partOfSpeech": "n.",
        "definition": "Intuitive sagacity or perception."
    },
    {
        "word": "clamorous",
        "partOfSpeech": "adj.",
        "definition": "Urgent in complaint or demand."
    },
    {
        "word": "clan",
        "partOfSpeech": "n.",
        "definition": "A tribe."
    },
    {
        "word": "clandestine",
        "partOfSpeech": "adj.",
        "definition": "Surreptitious."
    },
    {
        "word": "clangor",
        "partOfSpeech": "n.",
        "definition": "Clanking or a ringing, as of arms, chains, or bells; clamor."
    },
    {
        "word": "clarify",
        "partOfSpeech": "v.",
        "definition": "To render intelligible."
    },
    {
        "word": "clarion",
        "partOfSpeech": "n.",
        "definition": "A small shrill trumpet or bugle."
    },
    {
        "word": "classify",
        "partOfSpeech": "v.",
        "definition": "To arrange in a class or classes on the basis of observed resemblance; and differences."
    },
    {
        "word": "clearance",
        "partOfSpeech": "n.",
        "definition": "A certificate from the proper authorities that a vessel has complied with the law and may sail."
    },
    {
        "word": "clemency",
        "partOfSpeech": "n.",
        "definition": "Mercy."
    },
    {
        "word": "clement",
        "partOfSpeech": "adj.",
        "definition": "Compassionate."
    },
    {
        "word": "close-hauled",
        "partOfSpeech": "adj.",
        "definition": "Having the sails set for sailing as close to the wind as possible."
    },
    {
        "word": "clothier",
        "partOfSpeech": "n.",
        "definition": "One who makes or sells cloth or clothing."
    },
    {
        "word": "clumsy",
        "partOfSpeech": "adj.",
        "definition": "Awkward of movement."
    },
    {
        "word": "coagulate",
        "partOfSpeech": "v.",
        "definition": "To change into a clot or a jelly, as by heat, by chemical action, or by a ferment."
    },
    {
        "word": "coagulant",
        "partOfSpeech": "adj.",
        "definition": "Producing coagulation."
    },
    {
        "word": "coalescence",
        "partOfSpeech": "n.",
        "definition": "The act or process of coming together so as to form one body, combination, or product."
    },
    {
        "word": "coalition",
        "partOfSpeech": "n.",
        "definition": "Combination in a body or mass."
    },
    {
        "word": "coddle",
        "partOfSpeech": "v.",
        "definition": "To treat as a baby or an invalid."
    },
    {
        "word": "codicil",
        "partOfSpeech": "n.",
        "definition": "A supplement adding to, revoking, or explaining in the body of a will."
    },
    {
        "word": "coerce",
        "partOfSpeech": "v.",
        "definition": "To force."
    },
    {
        "word": "coercion",
        "partOfSpeech": "n.",
        "definition": "Forcible constraint or restraint, moral or physical."
    },
    {
        "word": "coercive",
        "partOfSpeech": "adj.",
        "definition": "Serving or tending to force."
    },
    {
        "word": "cogent",
        "partOfSpeech": "adj.",
        "definition": "Appealing strongly to the reason or conscience."
    },
    {
        "word": "cognate",
        "partOfSpeech": "adj.",
        "definition": "Akin."
    },
    {
        "word": "cognizant",
        "partOfSpeech": "adj.",
        "definition": "Taking notice."
    },
    {
        "word": "cohere",
        "partOfSpeech": "v.",
        "definition": "To stick together."
    },
    {
        "word": "cohesion",
        "partOfSpeech": "n.",
        "definition": "Consistency."
    },
    {
        "word": "cohesive",
        "partOfSpeech": "adj.",
        "definition": "Having the property of consistency."
    },
    {
        "word": "coincide",
        "partOfSpeech": "v.",
        "definition": "To correspond."
    },
    {
        "word": "coincidence",
        "partOfSpeech": "n.",
        "definition": "A circumstance so agreeing with another: often implying accident."
    },
    {
        "word": "coincident",
        "partOfSpeech": "adj.",
        "definition": "Taking place at the same time."
    },
    {
        "word": "collaborate",
        "partOfSpeech": "v.",
        "definition": "To labor or cooperate with another or others, especially in literary or scientific pursuits."
    },
    {
        "word": "collapse",
        "partOfSpeech": "v.",
        "definition": "To cause to shrink, fall in, or fail."
    },
    {
        "word": "collapsible",
        "partOfSpeech": "adj.",
        "definition": "That may or can collapse."
    },
    {
        "word": "colleague",
        "partOfSpeech": "n.",
        "definition": "An associate in professional employment."
    },
    {
        "word": "collective",
        "partOfSpeech": "adj.",
        "definition": "Consisting of a number of persons or objects considered as gathered into a mass, or sum."
    },
    {
        "word": "collector",
        "partOfSpeech": "n.",
        "definition": "One who makes a collection, as of objects of art, books, or the like."
    },
    {
        "word": "collegian",
        "partOfSpeech": "n.",
        "definition": "A college student."
    },
    {
        "word": "collide",
        "partOfSpeech": "v.",
        "definition": "To meet and strike violently."
    },
    {
        "word": "collier",
        "partOfSpeech": "n.",
        "definition": "One who works in a coal-mine."
    },
    {
        "word": "collision",
        "partOfSpeech": "n.",
        "definition": "Violent contact."
    },
    {
        "word": "colloquial",
        "partOfSpeech": "adj.",
        "definition": "Pertaining or peculiar to common speech as distinguished from literary."
    },
    {
        "word": "colloquialism",
        "partOfSpeech": "n.",
        "definition": "Form of speech used only or chiefly in conversation."
    },
    {
        "word": "colloquy",
        "partOfSpeech": "n.",
        "definition": "Conversation."
    },
    {
        "word": "collusion",
        "partOfSpeech": "n.",
        "definition": "A secret agreement for a wrongful purpose."
    },
    {
        "word": "colossus",
        "partOfSpeech": "n.",
        "definition": "Any strikingly great person or object."
    },
    {
        "word": "comely",
        "partOfSpeech": "adj.",
        "definition": "Handsome."
    },
    {
        "word": "comestible",
        "partOfSpeech": "adj.",
        "definition": "Fit to be eaten."
    },
    {
        "word": "comical",
        "partOfSpeech": "adj.",
        "definition": "Funny."
    },
    {
        "word": "commemorate",
        "partOfSpeech": "v.",
        "definition": "To serve as a remembrance of."
    },
    {
        "word": "commentary",
        "partOfSpeech": "n.",
        "definition": "A series of illustrative or explanatory notes on any important work."
    },
    {
        "word": "commingle",
        "partOfSpeech": "v.",
        "definition": "To blend."
    },
    {
        "word": "commissariat",
        "partOfSpeech": "n.",
        "definition": "The department of an army charged with the provision of its food and water and daily needs."
    },
    {
        "word": "commission",
        "partOfSpeech": "v.",
        "definition": "To empower."
    },
    {
        "word": "commitment",
        "partOfSpeech": "n.",
        "definition": "The act or process of entrusting or consigning for safe-keeping."
    },
    {
        "word": "committal",
        "partOfSpeech": "n.",
        "definition": "The act, fact, or result of committing, or the state of being"
    },
    {
        "word": "commodity",
        "partOfSpeech": "n.",
        "definition": "Something that is bought and sold."
    },
    {
        "word": "commotion",
        "partOfSpeech": "n.",
        "definition": "A disturbance or violent agitation."
    },
    {
        "word": "commute",
        "partOfSpeech": "v.",
        "definition": "To put something, especially something less severe, in place of."
    },
    {
        "word": "comparable",
        "partOfSpeech": "adj.",
        "definition": "Fit to be compared."
    },
    {
        "word": "comparative",
        "partOfSpeech": "adj.",
        "definition": "Relative."
    },
    {
        "word": "comparison",
        "partOfSpeech": "n.",
        "definition": "Examination of two or more objects with reference to their likeness or unlikeness."
    },
    {
        "word": "compensate",
        "partOfSpeech": "v.",
        "definition": "To remunerate."
    },
    {
        "word": "competence",
        "partOfSpeech": "n.",
        "definition": "Adequate qualification or capacity."
    },
    {
        "word": "competent",
        "partOfSpeech": "adj.",
        "definition": "Qualified."
    },
    {
        "word": "competitive",
        "partOfSpeech": "adj.",
        "definition": "characterized by rivalry."
    },
    {
        "word": "competitor",
        "partOfSpeech": "n.",
        "definition": "A rival."
    },
    {
        "word": "complacence",
        "partOfSpeech": "n.",
        "definition": "Satisfaction with one's acts or surroundings."
    },
    {
        "word": "complacent",
        "partOfSpeech": "adj.",
        "definition": "Pleased or satisfied with oneself."
    },
    {
        "word": "complaisance",
        "partOfSpeech": "n.",
        "definition": "Politeness."
    },
    {
        "word": "complaisant",
        "partOfSpeech": "adj.",
        "definition": "Agreeable."
    },
    {
        "word": "complement",
        "partOfSpeech": "v.",
        "definition": "To make complete."
    },
    {
        "word": "complex",
        "partOfSpeech": "adj.",
        "definition": "Complicated."
    },
    {
        "word": "compliant",
        "partOfSpeech": "adj.",
        "definition": "Yielding."
    },
    {
        "word": "complicate",
        "partOfSpeech": "v.",
        "definition": "To make complex, difficult, or hard to deal with."
    },
    {
        "word": "complication",
        "partOfSpeech": "n.",
        "definition": "An intermingling or combination of things or parts, especially in a perplexing manner."
    },
    {
        "word": "complicity",
        "partOfSpeech": "n.",
        "definition": "Participation or partnership, as in wrong-doing or with a wrong-doer."
    },
    {
        "word": "compliment",
        "partOfSpeech": "v.",
        "definition": "To address or gratify with expressions of delicate praise."
    },
    {
        "word": "component",
        "partOfSpeech": "n.",
        "definition": "A constituent element or part."
    },
    {
        "word": "comport",
        "partOfSpeech": "v.",
        "definition": "To conduct or behave (oneself)."
    },
    {
        "word": "composure",
        "partOfSpeech": "n.",
        "definition": "Calmness."
    },
    {
        "word": "comprehensible",
        "partOfSpeech": "adj.",
        "definition": "Intelligible."
    },
    {
        "word": "comprehension",
        "partOfSpeech": "n.",
        "definition": "Ability to know."
    },
    {
        "word": "comprehensive",
        "partOfSpeech": "adj.",
        "definition": "Large in scope or content."
    },
    {
        "word": "compress",
        "partOfSpeech": "v.",
        "definition": "To press together or into smaller space."
    },
    {
        "word": "compressible",
        "partOfSpeech": "adj.",
        "definition": "Capable of being pressed into smaller compass."
    },
    {
        "word": "compression",
        "partOfSpeech": "n.",
        "definition": "Constraint, as by force or authority."
    },
    {
        "word": "comprise",
        "partOfSpeech": "v.",
        "definition": "To consist of."
    },
    {
        "word": "compulsion",
        "partOfSpeech": "n.",
        "definition": "Coercion."
    },
    {
        "word": "compulsory",
        "partOfSpeech": "adj.",
        "definition": "Forced."
    },
    {
        "word": "compunction",
        "partOfSpeech": "n.",
        "definition": "Remorseful feeling."
    },
    {
        "word": "compute",
        "partOfSpeech": "v.",
        "definition": "To ascertain by mathematical calculation."
    },
    {
        "word": "concede",
        "partOfSpeech": "v.",
        "definition": "To surrender."
    },
    {
        "word": "conceit",
        "partOfSpeech": "n.",
        "definition": "Self-flattering opinion."
    },
    {
        "word": "conceive",
        "partOfSpeech": "v.",
        "definition": "To form an idea, mental image or thought of."
    },
    {
        "word": "concerto",
        "partOfSpeech": "n.",
        "definition": "A musical composition."
    },
    {
        "word": "concession",
        "partOfSpeech": "n.",
        "definition": "Anything granted or yielded, or admitted in response to a demand, petition, or claim."
    },
    {
        "word": "conciliate",
        "partOfSpeech": "v.",
        "definition": "To obtain the friendship of."
    },
    {
        "word": "conciliatory",
        "partOfSpeech": "adj.",
        "definition": "Tending to reconcile."
    },
    {
        "word": "conclusive",
        "partOfSpeech": "adj.",
        "definition": "Sufficient to convince or decide."
    },
    {
        "word": "concord",
        "partOfSpeech": "n.",
        "definition": "Harmony."
    },
    {
        "word": "concordance",
        "partOfSpeech": "n.",
        "definition": "Harmony."
    },
    {
        "word": "concur",
        "partOfSpeech": "v.",
        "definition": "To agree."
    },
    {
        "word": "concurrence",
        "partOfSpeech": "n.",
        "definition": "Agreement."
    },
    {
        "word": "concurrent",
        "partOfSpeech": "adj.",
        "definition": "Occurring or acting together."
    },
    {
        "word": "concussion",
        "partOfSpeech": "n.",
        "definition": "A violent shock to some organ by a fall or a sudden blow."
    },
    {
        "word": "condensation",
        "partOfSpeech": "n.",
        "definition": "The act or process of making dense or denser."
    },
    {
        "word": "condense",
        "partOfSpeech": "v.",
        "definition": "To abridge."
    },
    {
        "word": "condescend",
        "partOfSpeech": "v.",
        "definition": "To come down voluntarily to equal terms with inferiors."
    },
    {
        "word": "condolence",
        "partOfSpeech": "n.",
        "definition": "Expression of sympathy with a person in pain, sorrow, or misfortune."
    },
    {
        "word": "conduce",
        "partOfSpeech": "v.",
        "definition": "To bring about."
    },
    {
        "word": "conducive",
        "partOfSpeech": "adj.",
        "definition": "Contributing to an end."
    },
    {
        "word": "conductible",
        "partOfSpeech": "adj.",
        "definition": "Capable of being conducted or transmitted."
    },
    {
        "word": "conduit",
        "partOfSpeech": "n.",
        "definition": "A means for conducting something, particularly a tube, pipe, or passageway for a fluid."
    },
    {
        "word": "confectionery",
        "partOfSpeech": "n.",
        "definition": "The candy collectively that a confectioner makes or sells, as candy."
    },
    {
        "word": "confederacy",
        "partOfSpeech": "n.",
        "definition": "A number of states or persons in compact or league with each other, as for mutual aid."
    },
    {
        "word": "confederate",
        "partOfSpeech": "n.",
        "definition": "One who is united with others in a league, compact, or agreement."
    },
    {
        "word": "confer",
        "partOfSpeech": "v.",
        "definition": "To bestow."
    },
    {
        "word": "conferee",
        "partOfSpeech": "n.",
        "definition": "A person with whom another confers."
    },
    {
        "word": "confessor",
        "partOfSpeech": "n.",
        "definition": "A spiritual advisor."
    },
    {
        "word": "confidant",
        "partOfSpeech": "n.",
        "definition": "One to whom secrets are entrusted."
    },
    {
        "word": "confide",
        "partOfSpeech": "v.",
        "definition": "To reveal in trust or confidence."
    },
    {
        "word": "confidence",
        "partOfSpeech": "n.",
        "definition": "The state or feeling of trust in or reliance upon another."
    },
    {
        "word": "confident",
        "partOfSpeech": "adj.",
        "definition": "Assured."
    },
    {
        "word": "confinement",
        "partOfSpeech": "n.",
        "definition": "Restriction within limits or boundaries."
    },
    {
        "word": "confiscate",
        "partOfSpeech": "v.",
        "definition": "To appropriate (private property) as forfeited to the public use or treasury."
    },
    {
        "word": "conflagration",
        "partOfSpeech": "n.",
        "definition": "A great fire, as of many buildings, a forest, or the like."
    },
    {
        "word": "confluence",
        "partOfSpeech": "n.",
        "definition": "The place where streams meet."
    },
    {
        "word": "confluent",
        "partOfSpeech": "n.",
        "definition": "A stream that unites with another."
    },
    {
        "word": "conformance",
        "partOfSpeech": "n.",
        "definition": "The act or state or conforming."
    },
    {
        "word": "conformable",
        "partOfSpeech": "adj.",
        "definition": "Harmonious."
    },
    {
        "word": "conformation",
        "partOfSpeech": "n.",
        "definition": "General structure, form, or outline."
    },
    {
        "word": "conformity",
        "partOfSpeech": "n.",
        "definition": "Correspondence in form, manner, or use."
    },
    {
        "word": "confront",
        "partOfSpeech": "v.",
        "definition": "To encounter, as difficulties or obstacles."
    },
    {
        "word": "congeal",
        "partOfSpeech": "v.",
        "definition": "To coagulate."
    },
    {
        "word": "congenial",
        "partOfSpeech": "adj.",
        "definition": "Having kindred character or tastes."
    },
    {
        "word": "congest",
        "partOfSpeech": "v.",
        "definition": "To collect into a mass."
    },
    {
        "word": "congregate",
        "partOfSpeech": "v.",
        "definition": "To bring together into a crowd."
    },
    {
        "word": "coniferous",
        "partOfSpeech": "adj.",
        "definition": "Cone-bearing trees."
    },
    {
        "word": "conjecture",
        "partOfSpeech": "n.",
        "definition": "A guess."
    },
    {
        "word": "conjoin",
        "partOfSpeech": "v.",
        "definition": "To unite."
    },
    {
        "word": "conjugal",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to marriage, marital rights, or married persons."
    },
    {
        "word": "conjugate",
        "partOfSpeech": "adj.",
        "definition": "Joined together in pairs."
    },
    {
        "word": "conjugation",
        "partOfSpeech": "n.",
        "definition": "The state or condition of being joined together."
    },
    {
        "word": "conjunction",
        "partOfSpeech": "n.",
        "definition": "The state of being joined together, or the things so joined."
    },
    {
        "word": "connive",
        "partOfSpeech": "v.",
        "definition": "To be in collusion."
    },
    {
        "word": "connoisseur",
        "partOfSpeech": "n.",
        "definition": "A critical judge of art, especially one with thorough knowledge and sound judgment of art."
    },
    {
        "word": "connote",
        "partOfSpeech": "v.",
        "definition": "To mean; signify."
    },
    {
        "word": "connubial",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to marriage or matrimony."
    },
    {
        "word": "conquer",
        "partOfSpeech": "v.",
        "definition": "To overcome by force."
    },
    {
        "word": "consanguineous",
        "partOfSpeech": "adj.",
        "definition": "Descended from the same parent or ancestor."
    },
    {
        "word": "conscience",
        "partOfSpeech": "n.",
        "definition": "The faculty in man by which he distinguishes between right and wrong in character and conduct."
    },
    {
        "word": "conscientious",
        "partOfSpeech": "adj.",
        "definition": "Governed by moral standard."
    },
    {
        "word": "conscious",
        "partOfSpeech": "adj.",
        "definition": "Aware that one lives, feels, and thinks."
    },
    {
        "word": "conscript",
        "partOfSpeech": "v.",
        "definition": "To force into military service."
    },
    {
        "word": "consecrate",
        "partOfSpeech": "v.",
        "definition": "To set apart as sacred."
    },
    {
        "word": "consecutive",
        "partOfSpeech": "adj.",
        "definition": "Following in uninterrupted succession."
    },
    {
        "word": "consensus",
        "partOfSpeech": "n.",
        "definition": "A collective unanimous opinion of a number of persons."
    },
    {
        "word": "conservatism",
        "partOfSpeech": "n.",
        "definition": "Tendency to adhere to the existing order of things."
    },
    {
        "word": "conservative",
        "partOfSpeech": "adj.",
        "definition": "Adhering to the existing order of things."
    },
    {
        "word": "conservatory",
        "partOfSpeech": "n.",
        "definition": "An institution for instruction and training in music and declamation."
    },
    {
        "word": "consign",
        "partOfSpeech": "v.",
        "definition": "To entrust."
    },
    {
        "word": "consignee",
        "partOfSpeech": "n.",
        "definition": "A person to whom goods or other property has been entrusted."
    },
    {
        "word": "consignor",
        "partOfSpeech": "n.",
        "definition": "One who entrusts."
    },
    {
        "word": "consistency",
        "partOfSpeech": "n.",
        "definition": "A state of permanence."
    },
    {
        "word": "console",
        "partOfSpeech": "v.",
        "definition": "To comfort."
    },
    {
        "word": "consolidate",
        "partOfSpeech": "v.",
        "definition": "To combine into one body or system."
    },
    {
        "word": "consonance",
        "partOfSpeech": "n.",
        "definition": "The state or quality of being in accord with."
    },
    {
        "word": "consonant",
        "partOfSpeech": "adj.",
        "definition": "Being in agreement or harmony with."
    },
    {
        "word": "consort",
        "partOfSpeech": "n.",
        "definition": "A companion or associate."
    },
    {
        "word": "conspicuous",
        "partOfSpeech": "adj.",
        "definition": "Clearly visible."
    },
    {
        "word": "conspirator",
        "partOfSpeech": "n.",
        "definition": "One who agrees with others to cooperate in accomplishing some unlawful purpose."
    },
    {
        "word": "conspire",
        "partOfSpeech": "v.",
        "definition": "To plot."
    },
    {
        "word": "constable",
        "partOfSpeech": "n.",
        "definition": "An officer whose duty is to maintain the peace."
    },
    {
        "word": "constellation",
        "partOfSpeech": "n.",
        "definition": "An arbitrary assemblage or group of stars."
    },
    {
        "word": "consternation",
        "partOfSpeech": "n.",
        "definition": "Panic."
    },
    {
        "word": "constituency",
        "partOfSpeech": "n.",
        "definition": "The inhabitants or voters in a district represented in a legislative body."
    },
    {
        "word": "constituent",
        "partOfSpeech": "n.",
        "definition": "One who has the right to vote at an election."
    },
    {
        "word": "constrict",
        "partOfSpeech": "v.",
        "definition": "To bind."
    },
    {
        "word": "consul",
        "partOfSpeech": "n.",
        "definition": "An officer appointed to reside in a foreign city, chiefly to represent his country."
    },
    {
        "word": "consulate",
        "partOfSpeech": "n.",
        "definition": "The place in which a consul transacts official business."
    },
    {
        "word": "consummate",
        "partOfSpeech": "v.",
        "definition": "To bring to completion."
    },
    {
        "word": "consumption",
        "partOfSpeech": "n.",
        "definition": "Gradual destruction, as by burning, eating, etc., or by using up, wearing out, etc."
    },
    {
        "word": "consumptive",
        "partOfSpeech": "adj.",
        "definition": "Designed for gradual destruction."
    },
    {
        "word": "contagion",
        "partOfSpeech": "n.",
        "definition": "The communication of disease from person to person."
    },
    {
        "word": "contagious",
        "partOfSpeech": "adj.",
        "definition": "Transmitting disease."
    },
    {
        "word": "contaminate",
        "partOfSpeech": "v.",
        "definition": "To pollute."
    },
    {
        "word": "contemplate",
        "partOfSpeech": "v.",
        "definition": "To consider thoughtfully."
    },
    {
        "word": "contemporaneous",
        "partOfSpeech": "adj.",
        "definition": "Living, occurring, or existing at the same time."
    },
    {
        "word": "contemporary",
        "partOfSpeech": "adj.",
        "definition": "Living or existing at the same time."
    },
    {
        "word": "contemptible",
        "partOfSpeech": "adj.",
        "definition": "Worthy of scorn or disdain."
    },
    {
        "word": "contemptuous",
        "partOfSpeech": "adj.",
        "definition": "Disdainful."
    },
    {
        "word": "contender",
        "partOfSpeech": "n.",
        "definition": "One who exerts oneself in opposition or rivalry."
    },
    {
        "word": "contiguity",
        "partOfSpeech": "n.",
        "definition": "Proximity."
    },
    {
        "word": "contiguous",
        "partOfSpeech": "adj.",
        "definition": "Touching or joining at the edge or boundary."
    },
    {
        "word": "continence",
        "partOfSpeech": "n.",
        "definition": "Self-restraint with respect to desires, appetites, and passion."
    },
    {
        "word": "contingency",
        "partOfSpeech": "n.",
        "definition": "Possibility of happening."
    },
    {
        "word": "contingent",
        "partOfSpeech": "adj.",
        "definition": "Not predictable."
    },
    {
        "word": "continuance",
        "partOfSpeech": "n.",
        "definition": "Permanence."
    },
    {
        "word": "continuation",
        "partOfSpeech": "n.",
        "definition": "Prolongation."
    },
    {
        "word": "continuity",
        "partOfSpeech": "n.",
        "definition": "Uninterrupted connection in space, time, operation, or development."
    },
    {
        "word": "continuous",
        "partOfSpeech": "adj.",
        "definition": "Connected, extended, or prolonged without separation or interruption of sequence."
    },
    {
        "word": "contort",
        "partOfSpeech": "v.",
        "definition": "To twist into a misshapen form."
    },
    {
        "word": "contraband",
        "partOfSpeech": "n.",
        "definition": "Trade forbidden by law or treaty."
    },
    {
        "word": "contradiction",
        "partOfSpeech": "n.",
        "definition": "The assertion of the opposite of that which has been said."
    },
    {
        "word": "contradictory",
        "partOfSpeech": "adj.",
        "definition": "Inconsistent with itself."
    },
    {
        "word": "contraposition",
        "partOfSpeech": "n.",
        "definition": "A placing opposite."
    },
    {
        "word": "contravene",
        "partOfSpeech": "v.",
        "definition": "To prevent or obstruct the operation of."
    },
    {
        "word": "contribution",
        "partOfSpeech": "n.",
        "definition": "The act of giving for a common purpose."
    },
    {
        "word": "contributor",
        "partOfSpeech": "n.",
        "definition": "One who gives or furnishes, in common with others, for a common purpose."
    },
    {
        "word": "contrite",
        "partOfSpeech": "adj.",
        "definition": "Broken in spirit because of a sense of sin."
    },
    {
        "word": "contrivance",
        "partOfSpeech": "n.",
        "definition": "The act planning, devising, inventing, or adapting something to or for a special purpose."
    },
    {
        "word": "contrive",
        "partOfSpeech": "v.",
        "definition": "To manage or carry through by some device or scheme."
    },
    {
        "word": "control",
        "partOfSpeech": "v.",
        "definition": "To exercise a directing, restraining, or governing influence over."
    },
    {
        "word": "controller",
        "partOfSpeech": "n.",
        "definition": "One who or that which regulates or directs."
    },
    {
        "word": "contumacious",
        "partOfSpeech": "adj.",
        "definition": "Rebellious."
    },
    {
        "word": "contumacy",
        "partOfSpeech": "n.",
        "definition": "Contemptuous disregard of the requirements of rightful authority."
    },
    {
        "word": "contuse",
        "partOfSpeech": "v.",
        "definition": "To bruise by a blow, either with or without the breaking of the skin."
    },
    {
        "word": "contusion",
        "partOfSpeech": "n.",
        "definition": "A bruise."
    },
    {
        "word": "convalesce",
        "partOfSpeech": "v.",
        "definition": "To recover after a sickness."
    },
    {
        "word": "convalescence",
        "partOfSpeech": "n.",
        "definition": "The state of progressive restoration to health and strength after the cessation of disease."
    },
    {
        "word": "convalescent",
        "partOfSpeech": "adj.",
        "definition": "Recovering health after sickness."
    },
    {
        "word": "convene",
        "partOfSpeech": "v.",
        "definition": "To summon or cause to assemble."
    },
    {
        "word": "convenience",
        "partOfSpeech": "n.",
        "definition": "Fitness, as of time or place."
    },
    {
        "word": "converge",
        "partOfSpeech": "v.",
        "definition": "To cause to incline and approach nearer together."
    },
    {
        "word": "convergent",
        "partOfSpeech": "adj.",
        "definition": "Tending to one point."
    },
    {
        "word": "conversant",
        "partOfSpeech": "adj.",
        "definition": "Thoroughly informed."
    },
    {
        "word": "conversion",
        "partOfSpeech": "n.",
        "definition": "Change from one state or position to another, or from one form to another."
    },
    {
        "word": "convertible",
        "partOfSpeech": "adj.",
        "definition": "Interchangeable."
    },
    {
        "word": "convex",
        "partOfSpeech": "adj.",
        "definition": "Curving like the segment of the globe or of the surface of a circle."
    },
    {
        "word": "conveyance",
        "partOfSpeech": "n.",
        "definition": "That by which anything is transported."
    },
    {
        "word": "convivial",
        "partOfSpeech": "adj.",
        "definition": "Devoted to feasting, or to good-fellowship in eating or drinking."
    },
    {
        "word": "convolution",
        "partOfSpeech": "n.",
        "definition": "A winding motion."
    },
    {
        "word": "convolve",
        "partOfSpeech": "v.",
        "definition": "To move with a circling or winding motion."
    },
    {
        "word": "convoy",
        "partOfSpeech": "n.",
        "definition": "A protecting force accompanying property in course of transportation."
    },
    {
        "word": "convulse",
        "partOfSpeech": "v.",
        "definition": "To cause spasms in."
    },
    {
        "word": "convulsion",
        "partOfSpeech": "n.",
        "definition": "A violent and abnormal muscular contraction of the body."
    },
    {
        "word": "copious",
        "partOfSpeech": "adj.",
        "definition": "Plenteous."
    },
    {
        "word": "coquette",
        "partOfSpeech": "n.",
        "definition": "A flirt."
    },
    {
        "word": "cornice",
        "partOfSpeech": "n.",
        "definition": "An ornamental molding running round the walls of a room close to the ceiling."
    },
    {
        "word": "cornucopia",
        "partOfSpeech": "n.",
        "definition": "The horn of plenty, symbolizing peace and prosperity."
    },
    {
        "word": "corollary",
        "partOfSpeech": "n.",
        "definition": "A proposition following so obviously from another that it requires little demonstration."
    },
    {
        "word": "coronation",
        "partOfSpeech": "n.",
        "definition": "The act or ceremony of crowning a monarch."
    },
    {
        "word": "coronet",
        "partOfSpeech": "n.",
        "definition": "Inferior crown denoting, according to its form, various degrees of noble rank less than sovereign."
    },
    {
        "word": "corporal",
        "partOfSpeech": "adj.",
        "definition": "Belonging or relating to the body as opposed to the mind."
    },
    {
        "word": "corporate",
        "partOfSpeech": "adj.",
        "definition": "Belonging to a corporation."
    },
    {
        "word": "corporeal",
        "partOfSpeech": "adj.",
        "definition": "Of a material nature; physical."
    },
    {
        "word": "corps",
        "partOfSpeech": "n.",
        "definition": "A number or body of persons in some way associated or acting together."
    },
    {
        "word": "corpse",
        "partOfSpeech": "n.",
        "definition": "A dead body."
    },
    {
        "word": "corpulent",
        "partOfSpeech": "adj.",
        "definition": "Obese."
    },
    {
        "word": "corpuscle",
        "partOfSpeech": "n.",
        "definition": "A minute particle of matter."
    },
    {
        "word": "correlate",
        "partOfSpeech": "v.",
        "definition": "To put in some relation of connection or correspondence."
    },
    {
        "word": "correlative",
        "partOfSpeech": "adj.",
        "definition": "Mutually involving or implying one another."
    },
    {
        "word": "corrigible",
        "partOfSpeech": "adj.",
        "definition": "Capable of reformation."
    },
    {
        "word": "corroborate",
        "partOfSpeech": "v.",
        "definition": "To strengthen, as proof or conviction."
    },
    {
        "word": "corroboration",
        "partOfSpeech": "n.",
        "definition": "Confirmation."
    },
    {
        "word": "corrode",
        "partOfSpeech": "v.",
        "definition": "To ruin or destroy little by little."
    },
    {
        "word": "corrosion",
        "partOfSpeech": "n.",
        "definition": "Gradual decay by crumbling or surface disintegration."
    },
    {
        "word": "corrosive",
        "partOfSpeech": "n.",
        "definition": "That which causes gradual decay by crumbling or surface disintegration."
    },
    {
        "word": "corruptible",
        "partOfSpeech": "adj.",
        "definition": "Open to bribery."
    },
    {
        "word": "corruption",
        "partOfSpeech": "n.",
        "definition": "Loss of purity or integrity."
    },
    {
        "word": "cosmetic",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the art of beautifying, especially the complexion."
    },
    {
        "word": "cosmic",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the universe."
    },
    {
        "word": "cosmogony",
        "partOfSpeech": "n.",
        "definition": "A doctrine of creation or of the origin of the universe."
    },
    {
        "word": "cosmography",
        "partOfSpeech": "n.",
        "definition": "The science that describes the universe, including astronomy, geography, and geology."
    },
    {
        "word": "cosmology",
        "partOfSpeech": "n.",
        "definition": "The general science of the universe."
    },
    {
        "word": "cosmopolitan",
        "partOfSpeech": "adj.",
        "definition": "Common to all the world."
    },
    {
        "word": "cosmopolitanism",
        "partOfSpeech": "n.",
        "definition": "A cosmopolitan character."
    },
    {
        "word": "cosmos",
        "partOfSpeech": "n.",
        "definition": "The world or universe considered as a system, perfect in order and arrangement."
    },
    {
        "word": "counter-claim",
        "partOfSpeech": "n.",
        "definition": "A cross-demand alleged by a defendant in his favor against the plaintiff."
    },
    {
        "word": "counteract",
        "partOfSpeech": "v.",
        "definition": "To act in opposition to."
    },
    {
        "word": "counterbalance",
        "partOfSpeech": "v.",
        "definition": "To oppose with an equal force."
    },
    {
        "word": "countercharge",
        "partOfSpeech": "v.",
        "definition": "To accuse in return."
    },
    {
        "word": "counterfeit",
        "partOfSpeech": "adj.",
        "definition": "Made to resemble something else."
    },
    {
        "word": "counterpart",
        "partOfSpeech": "n.",
        "definition": "Something taken with another for the completion of either."
    },
    {
        "word": "countervail",
        "partOfSpeech": "v.",
        "definition": "To offset."
    },
    {
        "word": "counting-house",
        "partOfSpeech": "n.",
        "definition": "A house or office used for transacting business, bookkeeping, correspondence, etc."
    },
    {
        "word": "countryman",
        "partOfSpeech": "n.",
        "definition": "A rustic."
    },
    {
        "word": "courageous",
        "partOfSpeech": "adj.",
        "definition": "Brave."
    },
    {
        "word": "course",
        "partOfSpeech": "n.",
        "definition": "Line of motion or direction."
    },
    {
        "word": "courser",
        "partOfSpeech": "n.",
        "definition": "A fleet and spirited horse."
    },
    {
        "word": "courtesy",
        "partOfSpeech": "n.",
        "definition": "Politeness originating in kindness and exercised habitually."
    },
    {
        "word": "covenant",
        "partOfSpeech": "n.",
        "definition": "An agreement entered into by two or more persons or parties."
    },
    {
        "word": "covert",
        "partOfSpeech": "adj.",
        "definition": "Concealed, especially for an evil purpose."
    },
    {
        "word": "covey",
        "partOfSpeech": "n.",
        "definition": "A flock of quails or partridges."
    },
    {
        "word": "cower",
        "partOfSpeech": "v.",
        "definition": "To crouch down tremblingly, as through fear or shame."
    },
    {
        "word": "coxswain",
        "partOfSpeech": "n.",
        "definition": "One who steers a rowboat, or one who has charge of a ship's boat and its crew under an officer."
    },
    {
        "word": "crag",
        "partOfSpeech": "n.",
        "definition": "A rugged, ro cky projection on a cliff or l edge."
    },
    {
        "word": "cranium",
        "partOfSpeech": "n.",
        "definition": "The skull of an animal, especially that part enclosing the brain."
    },
    {
        "word": "crass",
        "partOfSpeech": "adj.",
        "definition": "Coarse or thick in nature or structure, as opposed to thin or fine."
    },
    {
        "word": "craving",
        "partOfSpeech": "n.",
        "definition": "A vehement desire."
    },
    {
        "word": "creak",
        "partOfSpeech": "n.",
        "definition": "A sharp, harsh, squeaking sound."
    },
    {
        "word": "creamery",
        "partOfSpeech": "n.",
        "definition": "A butter-making establishment."
    },
    {
        "word": "creamy",
        "partOfSpeech": "adj.",
        "definition": "Resembling or containing cream."
    },
    {
        "word": "credence",
        "partOfSpeech": "n.",
        "definition": "Belief."
    },
    {
        "word": "credible",
        "partOfSpeech": "adj.",
        "definition": "Believable."
    },
    {
        "word": "credulous",
        "partOfSpeech": "adj.",
        "definition": "Easily deceived."
    },
    {
        "word": "creed",
        "partOfSpeech": "n.",
        "definition": "A formal summary of fundamental points of religious belief."
    },
    {
        "word": "crematory",
        "partOfSpeech": "adj.",
        "definition": "A place for cremating dead bodies."
    },
    {
        "word": "crevasse",
        "partOfSpeech": "n.",
        "definition": "A deep crack or fissure in the ice of a glacier."
    },
    {
        "word": "crevice",
        "partOfSpeech": "n.",
        "definition": "A small fissure, as between two contiguous surfaces."
    },
    {
        "word": "criterion",
        "partOfSpeech": "n.",
        "definition": "A standard by which to determine the correctness of a judgment or conclusion."
    },
    {
        "word": "critique",
        "partOfSpeech": "n.",
        "definition": "A criticism or critical review."
    },
    {
        "word": "crockery",
        "partOfSpeech": "n.",
        "definition": "Earthenware made from baked clay."
    },
    {
        "word": "crucible",
        "partOfSpeech": "n.",
        "definition": "A trying and purifying test or agency."
    },
    {
        "word": "crusade",
        "partOfSpeech": "n.",
        "definition": "Any concerted movement, vigorously prosecuted, in behalf of an idea or principle."
    },
    {
        "word": "crustacean",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to a division of arthropods, containing lobsters, crabs, crawfish, etc."
    },
    {
        "word": "crustaceous",
        "partOfSpeech": "adj.",
        "definition": "Having a crust-like shell."
    },
    {
        "word": "cryptogram",
        "partOfSpeech": "n.",
        "definition": "Anything written in characters that are secret or so arranged as to have hidden meaning."
    },
    {
        "word": "crystallize",
        "partOfSpeech": "v.",
        "definition": "To bring together or give fixed shape to."
    },
    {
        "word": "cudgel",
        "partOfSpeech": "n.",
        "definition": "A short thick stick used as a club."
    },
    {
        "word": "culinary",
        "partOfSpeech": "adj.",
        "definition": "Of or pertaining to cooking or the kitchen."
    },
    {
        "word": "cull",
        "partOfSpeech": "v.",
        "definition": "To pick or sort out from the rest."
    },
    {
        "word": "culpable",
        "partOfSpeech": "adj.",
        "definition": "Guilty."
    },
    {
        "word": "culprit",
        "partOfSpeech": "n.",
        "definition": "A guilty person."
    },
    {
        "word": "culvert",
        "partOfSpeech": "n.",
        "definition": "Any artificial covered channel for the passage of water through a bank or under a road, canal."
    },
    {
        "word": "cupidity",
        "partOfSpeech": "n.",
        "definition": "Avarice."
    },
    {
        "word": "curable",
        "partOfSpeech": "adj.",
        "definition": "Capable of being remedied or corrected."
    },
    {
        "word": "curator",
        "partOfSpeech": "n.",
        "definition": "A person having charge as of a library or museum."
    },
    {
        "word": "curio",
        "partOfSpeech": "n.",
        "definition": "A piece of bric-a-brac."
    },
    {
        "word": "cursive",
        "partOfSpeech": "adj.",
        "definition": "Writing in which the letters are joined together."
    },
    {
        "word": "cursory",
        "partOfSpeech": "adj.",
        "definition": "Rapid and superficial."
    },
    {
        "word": "curt",
        "partOfSpeech": "adj.",
        "definition": "Concise, compressed, and abrupt in act or expression."
    },
    {
        "word": "curtail",
        "partOfSpeech": "v.",
        "definition": "To cut off or cut short."
    },
    {
        "word": "curtsy",
        "partOfSpeech": "n.",
        "definition": "A downward movement of the body by bending the knees."
    },
    {
        "word": "cycloid",
        "partOfSpeech": "adj.",
        "definition": "Like a circle."
    },
    {
        "word": "cygnet",
        "partOfSpeech": "n.",
        "definition": "A young swan."
    },
    {
        "word": "cynical",
        "partOfSpeech": "adj.",
        "definition": "Exhibiting moral skepticism."
    },
    {
        "word": "cynicism",
        "partOfSpeech": "n.",
        "definition": "Contempt for the opinions of others and of what others value."
    },
    {
        "word": "cynosure",
        "partOfSpeech": "n.",
        "definition": "That to which general interest or attention is directed."
    },
    {
        "word": "daring",
        "partOfSpeech": "adj.",
        "definition": "Brave."
    },
    {
        "word": "darkling",
        "partOfSpeech": "adv.",
        "definition": "Blindly."
    },
    {
        "word": "Darwinism",
        "partOfSpeech": "n.",
        "definition": "The doctrine that natural selection has been the prime cause of evolution of higher forms."
    },
    {
        "word": "dastard",
        "partOfSpeech": "n.",
        "definition": "A base coward."
    },
    {
        "word": "datum",
        "partOfSpeech": "n.",
        "definition": "A premise, starting-point, or given fact."
    },
    {
        "word": "dauntless",
        "partOfSpeech": "adj.",
        "definition": "Fearless."
    },
    {
        "word": "day-man",
        "partOfSpeech": "n.",
        "definition": "A day-laborer."
    },
    {
        "word": "dead-heat",
        "partOfSpeech": "n.",
        "definition": "A race in which two or more competitors come out even, and there is no winner."
    },
    {
        "word": "dearth",
        "partOfSpeech": "n.",
        "definition": "Scarcity, as of something customary, essential ,or desirable."
    },
    {
        "word": "death's-head",
        "partOfSpeech": "n.",
        "definition": "A human skull as a symbol of death."
    },
    {
        "word": "debase",
        "partOfSpeech": "v.",
        "definition": "To lower in character or virtue."
    },
    {
        "word": "debatable",
        "partOfSpeech": "adj.",
        "definition": "Subject to contention or dispute."
    },
    {
        "word": "debonair",
        "partOfSpeech": "adj.",
        "definition": "Having gentle or courteous bearing or manner."
    },
    {
        "word": "debut",
        "partOfSpeech": "n.",
        "definition": "A first appearance in society or on the stage."
    },
    {
        "word": "decagon",
        "partOfSpeech": "n.",
        "definition": "A figure with ten sides and ten angles."
    },
    {
        "word": "decagram",
        "partOfSpeech": "n.",
        "definition": "A weight of 10 grams."
    },
    {
        "word": "decaliter",
        "partOfSpeech": "n.",
        "definition": "A liquid and dry measure of 10 liters."
    },
    {
        "word": "decalogue",
        "partOfSpeech": "n.",
        "definition": "The ten commandments."
    },
    {
        "word": "Decameron",
        "partOfSpeech": "n.",
        "definition": "A volume consisting of ten parts or books."
    },
    {
        "word": "decameter",
        "partOfSpeech": "n.",
        "definition": "A length of ten meters."
    },
    {
        "word": "decamp",
        "partOfSpeech": "v.",
        "definition": "To leave suddenly or unexpectedly."
    },
    {
        "word": "decapitate",
        "partOfSpeech": "v.",
        "definition": "To behead."
    },
    {
        "word": "decapod",
        "partOfSpeech": "adj.",
        "definition": "Ten-footed or ten-armed."
    },
    {
        "word": "decasyllable",
        "partOfSpeech": "n.",
        "definition": "A line of ten syllables."
    },
    {
        "word": "deceit",
        "partOfSpeech": "n.",
        "definition": "Falsehood."
    },
    {
        "word": "deceitful",
        "partOfSpeech": "adj.",
        "definition": "Fraudulent."
    },
    {
        "word": "deceive",
        "partOfSpeech": "v.",
        "definition": "To mislead by or as by falsehood."
    },
    {
        "word": "decency",
        "partOfSpeech": "n.",
        "definition": "Moral fitness."
    },
    {
        "word": "decent",
        "partOfSpeech": "adj.",
        "definition": "Characterized by propriety of conduct, speech, manners, or dress."
    },
    {
        "word": "deciduous",
        "partOfSpeech": "adj.",
        "definition": "Falling off at maturity as petals after flowering, fruit when ripe, etc."
    },
    {
        "word": "decimal",
        "partOfSpeech": "adj.",
        "definition": "Founded on the number 10."
    },
    {
        "word": "decimate",
        "partOfSpeech": "v.",
        "definition": "To destroy a measurable or large proportion of."
    },
    {
        "word": "decipher",
        "partOfSpeech": "v.",
        "definition": "To find out the true words or meaning of, as something hardly legible. decisive ad. Conclusive."
    },
    {
        "word": "declamation",
        "partOfSpeech": "n.",
        "definition": "A speech recited or intended for recitation from memory in public."
    },
    {
        "word": "declamatory",
        "partOfSpeech": "adj.",
        "definition": "A full and formal style of utterance."
    },
    {
        "word": "declarative",
        "partOfSpeech": "adj.",
        "definition": "Containing a formal, positive, or explicit statement or affirmation."
    },
    {
        "word": "declension",
        "partOfSpeech": "n.",
        "definition": "The change of endings in nouns and adj. to express their different relations of gender."
    },
    {
        "word": "decorate",
        "partOfSpeech": "v.",
        "definition": "To embellish."
    },
    {
        "word": "decorous",
        "partOfSpeech": "adj.",
        "definition": "Suitable for the occasion or circumstances."
    },
    {
        "word": "decoy",
        "partOfSpeech": "n.",
        "definition": "Anything that allures, or is intended to allures into danger or temptation."
    },
    {
        "word": "decrepit",
        "partOfSpeech": "adj.",
        "definition": "Enfeebled, as by old age or some chronic infirmity."
    },
    {
        "word": "dedication",
        "partOfSpeech": "n.",
        "definition": "The voluntary consecration or relinquishment of something to an end or cause."
    },
    {
        "word": "deduce",
        "partOfSpeech": "v.",
        "definition": "To derive or draw as a conclusion by reasoning from given premises or principles."
    },
    {
        "word": "deface",
        "partOfSpeech": "v.",
        "definition": "To mar or disfigure the face or external surface of."
    },
    {
        "word": "defalcate",
        "partOfSpeech": "v.",
        "definition": "To cut off or take away, as a part of something."
    },
    {
        "word": "defamation",
        "partOfSpeech": "n.",
        "definition": "Malicious and groundless injury done to the reputation or good name of another."
    },
    {
        "word": "defame",
        "partOfSpeech": "v.",
        "definition": "To slander."
    },
    {
        "word": "default",
        "partOfSpeech": "n.",
        "definition": "The neglect or omission of a legal requirement."
    },
    {
        "word": "defendant",
        "partOfSpeech": "n.",
        "definition": "A person against whom a suit is brought."
    },
    {
        "word": "defensible",
        "partOfSpeech": "adj.",
        "definition": "Capable of being maintained or justified."
    },
    {
        "word": "defensive",
        "partOfSpeech": "adj.",
        "definition": "Carried on in resistance to aggression."
    },
    {
        "word": "defer",
        "partOfSpeech": "v.",
        "definition": "To delay or put off to some other time."
    },
    {
        "word": "deference",
        "partOfSpeech": "n.",
        "definition": "Respectful submission or yielding, as to another's opinion, wishes, or judgment."
    },
    {
        "word": "defiant",
        "partOfSpeech": "adj.",
        "definition": "Characterized by bold or insolent opposition."
    },
    {
        "word": "deficiency",
        "partOfSpeech": "n.",
        "definition": "Lack or insufficiency."
    },
    {
        "word": "deficient",
        "partOfSpeech": "adj.",
        "definition": "Not having an adequate or proper supply or amount."
    },
    {
        "word": "definite",
        "partOfSpeech": "adj.",
        "definition": "Having an exact signification or positive meaning."
    },
    {
        "word": "deflect",
        "partOfSpeech": "v.",
        "definition": "To cause to turn aside or downward."
    },
    {
        "word": "deforest",
        "partOfSpeech": "v.",
        "definition": "To clear of forests."
    },
    {
        "word": "deform",
        "partOfSpeech": "v.",
        "definition": "To disfigure."
    },
    {
        "word": "deformity",
        "partOfSpeech": "n.",
        "definition": "A disfigurement."
    },
    {
        "word": "defraud",
        "partOfSpeech": "v.",
        "definition": "To deprive of something dishonestly."
    },
    {
        "word": "defray",
        "partOfSpeech": "v.",
        "definition": "To make payment for."
    },
    {
        "word": "degeneracy",
        "partOfSpeech": "n.",
        "definition": "A becoming worse."
    },
    {
        "word": "degenerate",
        "partOfSpeech": "v.",
        "definition": "To become worse or inferior."
    },
    {
        "word": "degradation",
        "partOfSpeech": "n.",
        "definition": "Diminution, as of strength or magnitude."
    },
    {
        "word": "degrade",
        "partOfSpeech": "v.",
        "definition": "To take away honors or position from."
    },
    {
        "word": "dehydrate",
        "partOfSpeech": "v.",
        "definition": "To deprive of water."
    },
    {
        "word": "deify",
        "partOfSpeech": "v.",
        "definition": "To regard or worship as a god."
    },
    {
        "word": "deign",
        "partOfSpeech": "v.",
        "definition": "To deem worthy of notice or account."
    },
    {
        "word": "deist",
        "partOfSpeech": "n.",
        "definition": "One who believes in God, but denies supernatural revelation."
    },
    {
        "word": "deity",
        "partOfSpeech": "n.",
        "definition": "A god, goddess, or divine person."
    },
    {
        "word": "deject",
        "partOfSpeech": "v.",
        "definition": "To dishearten."
    },
    {
        "word": "dejection",
        "partOfSpeech": "n.",
        "definition": "Melancholy."
    },
    {
        "word": "delectable",
        "partOfSpeech": "adj.",
        "definition": "Delightful to the taste or to the senses."
    },
    {
        "word": "delectation",
        "partOfSpeech": "n.",
        "definition": "Delight."
    },
    {
        "word": "deleterious",
        "partOfSpeech": "adj.",
        "definition": "Hurtful, morally or physically."
    },
    {
        "word": "delicacy",
        "partOfSpeech": "n.",
        "definition": "That which is agreeable to a fine taste."
    },
    {
        "word": "delineate",
        "partOfSpeech": "v.",
        "definition": "To represent by sketch or diagram."
    },
    {
        "word": "deliquesce",
        "partOfSpeech": "v.",
        "definition": "To dissolve gradually and become liquid by absorption of moisture from the air."
    },
    {
        "word": "delirious",
        "partOfSpeech": "adj.",
        "definition": "Raving."
    },
    {
        "word": "delude",
        "partOfSpeech": "v.",
        "definition": "To mislead the mind or judgment of."
    },
    {
        "word": "deluge",
        "partOfSpeech": "v.",
        "definition": "To overwhelm with a flood of water."
    },
    {
        "word": "delusion",
        "partOfSpeech": "n.",
        "definition": "Mistaken conviction, especially when more or less enduring."
    },
    {
        "word": "demagnetize",
        "partOfSpeech": "v.",
        "definition": "To deprive (a magnet) of magnetism."
    },
    {
        "word": "demagogue",
        "partOfSpeech": "n.",
        "definition": "An unprincipled politician."
    },
    {
        "word": "demeanor",
        "partOfSpeech": "n.",
        "definition": "Deportment."
    },
    {
        "word": "demented",
        "partOfSpeech": "adj.",
        "definition": "Insane."
    },
    {
        "word": "demerit",
        "partOfSpeech": "n.",
        "definition": "A mark for failure or bad conduct."
    },
    {
        "word": "demise",
        "partOfSpeech": "n.",
        "definition": "Death."
    },
    {
        "word": "demobilize",
        "partOfSpeech": "v.",
        "definition": "To disband, as troops."
    },
    {
        "word": "demolish",
        "partOfSpeech": "v.",
        "definition": "To annihilate."
    },
    {
        "word": "demonstrable",
        "partOfSpeech": "adj.",
        "definition": "Capable of positive proof."
    },
    {
        "word": "demonstrate",
        "partOfSpeech": "v.",
        "definition": "To prove indubitably."
    },
    {
        "word": "demonstrative",
        "partOfSpeech": "adj.",
        "definition": "Inclined to strong exhibition or expression of feeling or thoughts."
    },
    {
        "word": "demonstrator",
        "partOfSpeech": "n.",
        "definition": "One who proves in a convincing and conclusive manner."
    },
    {
        "word": "demulcent",
        "partOfSpeech": "n.",
        "definition": "Any application soothing to an irritable surface"
    },
    {
        "word": "demurrage",
        "partOfSpeech": "n.",
        "definition": "the detention of a vessel beyond the specified time of sailing."
    },
    {
        "word": "dendroid",
        "partOfSpeech": "adj.",
        "definition": "Like a tree."
    },
    {
        "word": "dendrology",
        "partOfSpeech": "n.",
        "definition": "The natural history of trees."
    },
    {
        "word": "denizen",
        "partOfSpeech": "n.",
        "definition": "Inhabitant."
    },
    {
        "word": "denominate",
        "partOfSpeech": "v.",
        "definition": "To give a name or epithet to."
    },
    {
        "word": "denomination",
        "partOfSpeech": "n.",
        "definition": "A body of Christians united by a common faith and form of worship and discipline."
    },
    {
        "word": "denominator",
        "partOfSpeech": "n.",
        "definition": "Part of a fraction which expresses the number of equal parts into which the unit is divided."
    },
    {
        "word": "denote",
        "partOfSpeech": "v.",
        "definition": "To designate by word or mark."
    },
    {
        "word": "denouement",
        "partOfSpeech": "n.",
        "definition": "That part of a play or story in which the mystery is cleared up."
    },
    {
        "word": "denounce",
        "partOfSpeech": "v.",
        "definition": "To point out or publicly accuse as deserving of punishment, censure, or odium."
    },
    {
        "word": "dentifrice",
        "partOfSpeech": "n.",
        "definition": "Any preparation used for cleaning the teeth."
    },
    {
        "word": "denude",
        "partOfSpeech": "v.",
        "definition": "To strip the covering from."
    },
    {
        "word": "denunciation",
        "partOfSpeech": "n.",
        "definition": "The act of declaring an action or person worthy of reprobation or punishment."
    },
    {
        "word": "deplete",
        "partOfSpeech": "v.",
        "definition": "To reduce or lessen, as by use, exhaustion, or waste."
    },
    {
        "word": "deplorable",
        "partOfSpeech": "adj.",
        "definition": "Contemptible."
    },
    {
        "word": "deplore",
        "partOfSpeech": "v.",
        "definition": "To regard with grief or sorrow."
    },
    {
        "word": "deponent",
        "partOfSpeech": "adj.",
        "definition": "Laying down."
    },
    {
        "word": "depopulate",
        "partOfSpeech": "v.",
        "definition": "To remove the inhabitants from."
    },
    {
        "word": "deport",
        "partOfSpeech": "v.",
        "definition": "To take or send away forcibly, as to a penal colony."
    },
    {
        "word": "deportment",
        "partOfSpeech": "n.",
        "definition": "Demeanor."
    },
    {
        "word": "deposition",
        "partOfSpeech": "n.",
        "definition": "Testimony legally taken on interrogatories and reduced to writing, for use as evidence in court."
    },
    {
        "word": "depositor",
        "partOfSpeech": "n.",
        "definition": "One who makes a deposit, or has an amount deposited."
    },
    {
        "word": "depository",
        "partOfSpeech": "n.",
        "definition": "A place where anything is kept in safety."
    },
    {
        "word": "deprave",
        "partOfSpeech": "v.",
        "definition": "To render bad, especially morally bad."
    },
    {
        "word": "deprecate",
        "partOfSpeech": "v.",
        "definition": "To express disapproval or regret for, with hope for the opposite."
    },
    {
        "word": "depreciate",
        "partOfSpeech": "v.",
        "definition": "To lessen the worth of."
    },
    {
        "word": "depreciation",
        "partOfSpeech": "n.",
        "definition": "A lowering in value or an underrating in worth."
    },
    {
        "word": "depress",
        "partOfSpeech": "v.",
        "definition": "To press down."
    },
    {
        "word": "depression",
        "partOfSpeech": "n.",
        "definition": "A falling of the spirits."
    },
    {
        "word": "depth",
        "partOfSpeech": "n.",
        "definition": "Deepness."
    },
    {
        "word": "derelict",
        "partOfSpeech": "adj.",
        "definition": "Neglectful of obligation."
    },
    {
        "word": "deride",
        "partOfSpeech": "v.",
        "definition": "To ridicule."
    },
    {
        "word": "derisible",
        "partOfSpeech": "adj.",
        "definition": "Open to ridicule."
    },
    {
        "word": "derision",
        "partOfSpeech": "n.",
        "definition": "Ridicule."
    },
    {
        "word": "derivation",
        "partOfSpeech": "n.",
        "definition": "That process by which a word is traced from its original root or primitive form and meaning."
    },
    {
        "word": "derivative",
        "partOfSpeech": "adj.",
        "definition": "Coming or acquired from some origin."
    },
    {
        "word": "derive",
        "partOfSpeech": "v.",
        "definition": "To deduce, as from a premise."
    },
    {
        "word": "dermatology",
        "partOfSpeech": "n.",
        "definition": "The branch of medical science which relates to the skin and its diseases."
    },
    {
        "word": "derrick",
        "partOfSpeech": "n.",
        "definition": "An apparatus for hoisting and swinging great weights."
    },
    {
        "word": "descendant",
        "partOfSpeech": "n.",
        "definition": "One who is descended lineally from another, as a child, grandchild, etc."
    },
    {
        "word": "descendent",
        "partOfSpeech": "adj.",
        "definition": "Proceeding downward."
    },
    {
        "word": "descent",
        "partOfSpeech": "n.",
        "definition": "The act of moving or going downward."
    },
    {
        "word": "descry",
        "partOfSpeech": "v.",
        "definition": "To discern."
    },
    {
        "word": "desert",
        "partOfSpeech": "v.",
        "definition": "To abandon without regard to the welfare of the abandoned"
    },
    {
        "word": "desiccant",
        "partOfSpeech": "n.",
        "definition": "Any remedy which, when applied externally, dries up or absorbs moisture, as that of wounds."
    },
    {
        "word": "designate",
        "partOfSpeech": "v.",
        "definition": "To select or appoint, as by authority."
    },
    {
        "word": "desist",
        "partOfSpeech": "v.",
        "definition": "To cease from action."
    },
    {
        "word": "desistance",
        "partOfSpeech": "n.",
        "definition": "Cessation."
    },
    {
        "word": "despair",
        "partOfSpeech": "n.",
        "definition": "Utter hopelessness and despondency."
    },
    {
        "word": "desperado",
        "partOfSpeech": "n.",
        "definition": "One without regard for law or life."
    },
    {
        "word": "desperate",
        "partOfSpeech": "adj.",
        "definition": "Resorted to in a last extremity, or as if prompted by utter despair."
    },
    {
        "word": "despicable",
        "partOfSpeech": "adj.",
        "definition": "Contemptible."
    },
    {
        "word": "despite",
        "partOfSpeech": "prep.",
        "definition": "In spite of."
    },
    {
        "word": "despond",
        "partOfSpeech": "v.",
        "definition": "To lose spirit, courage, or hope."
    },
    {
        "word": "despondent",
        "partOfSpeech": "adj.",
        "definition": "Disheartened."
    },
    {
        "word": "despot",
        "partOfSpeech": "n.",
        "definition": "An absolute and irresponsible monarch."
    },
    {
        "word": "despotism",
        "partOfSpeech": "n.",
        "definition": "Any severe and strict rule in which the judgment of the governed has little or no part."
    },
    {
        "word": "destitute",
        "partOfSpeech": "adj.",
        "definition": "Poverty-stricken."
    },
    {
        "word": "desultory",
        "partOfSpeech": "adj.",
        "definition": "Not connected with what precedes."
    },
    {
        "word": "deter",
        "partOfSpeech": "v.",
        "definition": "To frighten away."
    },
    {
        "word": "deteriorate",
        "partOfSpeech": "v.",
        "definition": "To grow worse."
    },
    {
        "word": "determinate",
        "partOfSpeech": "adj.",
        "definition": "Definitely limited or fixed."
    },
    {
        "word": "determination",
        "partOfSpeech": "n.",
        "definition": "The act of deciding."
    },
    {
        "word": "deterrent",
        "partOfSpeech": "adj.",
        "definition": "Hindering from action through fear."
    },
    {
        "word": "detest",
        "partOfSpeech": "v.",
        "definition": "To dislike or hate with intensity."
    },
    {
        "word": "detract",
        "partOfSpeech": "v.",
        "definition": "To take away in such manner as to lessen value or estimation."
    },
    {
        "word": "detriment",
        "partOfSpeech": "n.",
        "definition": "Something that causes damage, depreciation, or loss."
    },
    {
        "word": "detrude",
        "partOfSpeech": "v.",
        "definition": "To push down forcibly."
    },
    {
        "word": "deviate",
        "partOfSpeech": "v.",
        "definition": "To take a different course."
    },
    {
        "word": "devilry",
        "partOfSpeech": "n.",
        "definition": "Malicious mischief."
    },
    {
        "word": "deviltry",
        "partOfSpeech": "n.",
        "definition": "Wanton and malicious mischief."
    },
    {
        "word": "devious",
        "partOfSpeech": "adj.",
        "definition": "Out of the common or regular track."
    },
    {
        "word": "devise",
        "partOfSpeech": "v.",
        "definition": "To invent."
    },
    {
        "word": "devout",
        "partOfSpeech": "adj.",
        "definition": "Religious."
    },
    {
        "word": "dexterity",
        "partOfSpeech": "n.",
        "definition": "Readiness, precision, efficiency, and ease in any physical activity or in any mechanical work."
    },
    {
        "word": "diabolic",
        "partOfSpeech": "adj.",
        "definition": "Characteristic of the devil."
    },
    {
        "word": "diacritical",
        "partOfSpeech": "adj.",
        "definition": "Marking a difference."
    },
    {
        "word": "diagnose",
        "partOfSpeech": "v.",
        "definition": "To distinguish, as a disease, by its characteristic phenomena."
    },
    {
        "word": "diagnosis",
        "partOfSpeech": "n.",
        "definition": "Determination of the distinctive nature of a disease."
    },
    {
        "word": "dialect",
        "partOfSpeech": "n.",
        "definition": "Forms of speech collectively that are peculiar to the people of a particular district."
    },
    {
        "word": "dialectician",
        "partOfSpeech": "n.",
        "definition": "A logician."
    },
    {
        "word": "dialogue",
        "partOfSpeech": "n.",
        "definition": "A formal conversation in which two or more take part."
    },
    {
        "word": "diaphanous",
        "partOfSpeech": "adj.",
        "definition": "Transparent."
    },
    {
        "word": "diatomic",
        "partOfSpeech": "adj.",
        "definition": "Containing only two atoms."
    },
    {
        "word": "diatribe",
        "partOfSpeech": "n.",
        "definition": "A bitter or malicious criticism."
    },
    {
        "word": "dictum",
        "partOfSpeech": "n.",
        "definition": "A positive utterance."
    },
    {
        "word": "didactic",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to teaching."
    },
    {
        "word": "difference",
        "partOfSpeech": "n.",
        "definition": "Dissimilarity in any respect."
    },
    {
        "word": "differentia",
        "partOfSpeech": "n.",
        "definition": "Any essential characteristic of a species by reason of which it differs from other species."
    },
    {
        "word": "differential",
        "partOfSpeech": "adj.",
        "definition": "Distinctive."
    },
    {
        "word": "differentiate",
        "partOfSpeech": "v.",
        "definition": "To acquire a distinct and separate character."
    },
    {
        "word": "diffidence",
        "partOfSpeech": "n.",
        "definition": "Self-distrust."
    },
    {
        "word": "diffident",
        "partOfSpeech": "adj.",
        "definition": "Affected or possessed with self-distrust."
    },
    {
        "word": "diffusible",
        "partOfSpeech": "adj.",
        "definition": "Spreading rapidly through the system and acting quickly."
    },
    {
        "word": "diffusion",
        "partOfSpeech": "n.",
        "definition": "Dispersion."
    },
    {
        "word": "dignitary",
        "partOfSpeech": "n.",
        "definition": "One who holds high rank."
    },
    {
        "word": "digraph",
        "partOfSpeech": "n.",
        "definition": "A union of two characters representing a single sound."
    },
    {
        "word": "digress",
        "partOfSpeech": "v.",
        "definition": "To turn aside from the main subject and for a time dwell on some incidental matter. dilapidated pa. Fallen into decay or partial ruin."
    },
    {
        "word": "dilate",
        "partOfSpeech": "v.",
        "definition": "To enlarge in all directions."
    },
    {
        "word": "dilatory",
        "partOfSpeech": "adj.",
        "definition": "Tending to cause delay."
    },
    {
        "word": "dilemma",
        "partOfSpeech": "n.",
        "definition": "A situation in which a choice between opposing modes of conduct is necessary."
    },
    {
        "word": "dilettante",
        "partOfSpeech": "n.",
        "definition": "A superficial amateur."
    },
    {
        "word": "diligence",
        "partOfSpeech": "n.",
        "definition": "Careful and persevering effort to accomplish what is undertaken."
    },
    {
        "word": "dilute",
        "partOfSpeech": "v.",
        "definition": "To make more fluid or less concentrated by admixture with something."
    },
    {
        "word": "diminution",
        "partOfSpeech": "n.",
        "definition": "Reduction."
    },
    {
        "word": "dimly",
        "partOfSpeech": "adv.",
        "definition": "Obscurely."
    },
    {
        "word": "diphthong",
        "partOfSpeech": "n.",
        "definition": "The sound produced by combining two vowels in to a single syllable or running together the sounds."
    },
    {
        "word": "diplomacy",
        "partOfSpeech": "n.",
        "definition": "Tact, shrewdness, or skill in conducting any kind of negotiations or in social matters."
    },
    {
        "word": "diplomat",
        "partOfSpeech": "n.",
        "definition": "A representative of one sovereign state at the capital or court of another."
    },
    {
        "word": "diplomatic",
        "partOfSpeech": "adj.",
        "definition": "Characterized by special tact in negotiations."
    },
    {
        "word": "diplomatist",
        "partOfSpeech": "n.",
        "definition": "One remarkable for tact and shrewd management."
    },
    {
        "word": "disagree",
        "partOfSpeech": "v.",
        "definition": "To be opposite in opinion."
    },
    {
        "word": "disallow",
        "partOfSpeech": "v.",
        "definition": "To withhold permission or sanction."
    },
    {
        "word": "disappear",
        "partOfSpeech": "v.",
        "definition": "To cease to exist, either actually or for the time being."
    },
    {
        "word": "disappoint",
        "partOfSpeech": "v.",
        "definition": "To fail to fulfill the expectation, hope, wish, or desire of."
    },
    {
        "word": "disapprove",
        "partOfSpeech": "v.",
        "definition": "To regard with blame."
    },
    {
        "word": "disarm",
        "partOfSpeech": "v.",
        "definition": "To deprive of weapons."
    },
    {
        "word": "disarrange",
        "partOfSpeech": "v.",
        "definition": "To throw out of order."
    },
    {
        "word": "disavow",
        "partOfSpeech": "v.",
        "definition": "To disclaim responsibility for."
    },
    {
        "word": "disavowal",
        "partOfSpeech": "n.",
        "definition": "Denial."
    },
    {
        "word": "disbeliever",
        "partOfSpeech": "n.",
        "definition": "One who refuses to believe."
    },
    {
        "word": "disburden",
        "partOfSpeech": "v.",
        "definition": "To disencumber."
    },
    {
        "word": "disburse",
        "partOfSpeech": "v.",
        "definition": "To pay out or expend, as money from a fund."
    },
    {
        "word": "discard",
        "partOfSpeech": "v.",
        "definition": "To reject."
    },
    {
        "word": "discernible",
        "partOfSpeech": "adj.",
        "definition": "Perceivable."
    },
    {
        "word": "disciple",
        "partOfSpeech": "n.",
        "definition": "One who believes the teaching of another, or who adopts and follows some doctrine."
    },
    {
        "word": "disciplinary",
        "partOfSpeech": "adj.",
        "definition": "Having the nature of systematic training or subjection to authority."
    },
    {
        "word": "discipline",
        "partOfSpeech": "v.",
        "definition": "To train to obedience."
    },
    {
        "word": "disclaim",
        "partOfSpeech": "v.",
        "definition": "To disavow any claim to, connection with, or responsibility to."
    },
    {
        "word": "discolor",
        "partOfSpeech": "v.",
        "definition": "To stain."
    },
    {
        "word": "discomfit",
        "partOfSpeech": "v.",
        "definition": "To put to confusion."
    },
    {
        "word": "discomfort",
        "partOfSpeech": "n.",
        "definition": "The state of being positively uncomfortable."
    },
    {
        "word": "disconnect",
        "partOfSpeech": "v.",
        "definition": "To undo or dissolve the connection or association of."
    },
    {
        "word": "disconsolate",
        "partOfSpeech": "adj.",
        "definition": "Grief-stricken."
    },
    {
        "word": "discontinuance",
        "partOfSpeech": "n.",
        "definition": "Interruption or intermission."
    },
    {
        "word": "discord",
        "partOfSpeech": "n.",
        "definition": "Absence of harmoniousness."
    },
    {
        "word": "discountenance",
        "partOfSpeech": "v.",
        "definition": "To look upon with disfavor."
    },
    {
        "word": "discover",
        "partOfSpeech": "v.",
        "definition": "To get first sight or knowledge of, as something previously unknown or unperceived."
    },
    {
        "word": "discredit",
        "partOfSpeech": "v.",
        "definition": "To injure the reputation of."
    },
    {
        "word": "discreet",
        "partOfSpeech": "adj.",
        "definition": "Judicious."
    },
    {
        "word": "discrepant",
        "partOfSpeech": "adj.",
        "definition": "Opposite."
    },
    {
        "word": "discriminate",
        "partOfSpeech": "v.",
        "definition": "To draw a distinction."
    },
    {
        "word": "discursive",
        "partOfSpeech": "adj.",
        "definition": "Passing from one subject to another."
    },
    {
        "word": "discussion",
        "partOfSpeech": "n.",
        "definition": "Debate."
    },
    {
        "word": "disenfranchise",
        "partOfSpeech": "v.",
        "definition": "To deprive of any right privilege or power"
    },
    {
        "word": "disengage",
        "partOfSpeech": "v.",
        "definition": "To become detached."
    },
    {
        "word": "disfavor",
        "partOfSpeech": "n.",
        "definition": "Disregard."
    },
    {
        "word": "disfigure",
        "partOfSpeech": "v.",
        "definition": "To impair or injure the beauty, symmetry, or appearance of."
    },
    {
        "word": "dishabille",
        "partOfSpeech": "n.",
        "definition": "Undress or negligent attire."
    },
    {
        "word": "dishonest",
        "partOfSpeech": "adj.",
        "definition": "Untrustworthy."
    },
    {
        "word": "disillusion",
        "partOfSpeech": "v.",
        "definition": "To disenchant."
    },
    {
        "word": "disinfect",
        "partOfSpeech": "v.",
        "definition": "To remove or destroy the poison of infectious or contagious diseases."
    },
    {
        "word": "disinfectant",
        "partOfSpeech": "n.",
        "definition": "A substance used to destroy the germs of infectious diseases."
    },
    {
        "word": "disinherit",
        "partOfSpeech": "v.",
        "definition": "To deprive of an inheritance."
    },
    {
        "word": "disinterested",
        "partOfSpeech": "adj.",
        "definition": "Impartial."
    },
    {
        "word": "disjunctive",
        "partOfSpeech": "adj.",
        "definition": "Helping or serving to disconnect or separate."
    },
    {
        "word": "dislocate",
        "partOfSpeech": "v.",
        "definition": "To put out of proper place or order."
    },
    {
        "word": "dismissal",
        "partOfSpeech": "n.",
        "definition": "Displacement by authority from an office or an employment."
    },
    {
        "word": "dismount",
        "partOfSpeech": "v.",
        "definition": "To throw down, push off, or otherwise remove from a horse or the like."
    },
    {
        "word": "disobedience",
        "partOfSpeech": "n.",
        "definition": "Neglect or refusal to comply with an authoritative injunction."
    },
    {
        "word": "disobedient",
        "partOfSpeech": "adj.",
        "definition": "Neglecting or refusing to obey."
    },
    {
        "word": "disown",
        "partOfSpeech": "v.",
        "definition": "To refuse to acknowledge as one's own or as connected with oneself."
    },
    {
        "word": "disparage",
        "partOfSpeech": "v.",
        "definition": "To regard or speak of slightingly."
    },
    {
        "word": "disparity",
        "partOfSpeech": "n.",
        "definition": "Inequality."
    },
    {
        "word": "dispel",
        "partOfSpeech": "v.",
        "definition": "To drive away by or as by scattering in different directions."
    },
    {
        "word": "dispensation",
        "partOfSpeech": "n.",
        "definition": "That which is bestowed on or appointed to one from a higher power."
    },
    {
        "word": "displace",
        "partOfSpeech": "v.",
        "definition": "To put out of the proper or accustomed place."
    },
    {
        "word": "dispossess",
        "partOfSpeech": "v.",
        "definition": "To deprive of actual occupancy, especially of real estate."
    },
    {
        "word": "disputation",
        "partOfSpeech": "n.",
        "definition": "Verbal controversy."
    },
    {
        "word": "disqualify",
        "partOfSpeech": "v.",
        "definition": "To debar."
    },
    {
        "word": "disquiet",
        "partOfSpeech": "v.",
        "definition": "To deprive of peace or tranquility."
    },
    {
        "word": "disregard",
        "partOfSpeech": "v.",
        "definition": "To take no notice of."
    },
    {
        "word": "disreputable",
        "partOfSpeech": "adj.",
        "definition": "Dishonorable or disgraceful."
    },
    {
        "word": "disrepute",
        "partOfSpeech": "n.",
        "definition": "A bad name or character."
    },
    {
        "word": "disrobe",
        "partOfSpeech": "v.",
        "definition": "To unclothe."
    },
    {
        "word": "disrupt",
        "partOfSpeech": "v.",
        "definition": "To burst or break asunder."
    },
    {
        "word": "dissatisfy",
        "partOfSpeech": "v.",
        "definition": "To displease."
    },
    {
        "word": "dissect",
        "partOfSpeech": "v.",
        "definition": "To cut apart or to pieces."
    },
    {
        "word": "dissection",
        "partOfSpeech": "n.",
        "definition": "The act or operation of cutting in pieces, specifically of a plant or an animal."
    },
    {
        "word": "dissemble",
        "partOfSpeech": "v.",
        "definition": "To hide by pretending something different."
    },
    {
        "word": "disseminate",
        "partOfSpeech": "v.",
        "definition": "To sow or scatter abroad, as seed is sown."
    },
    {
        "word": "dissension",
        "partOfSpeech": "n.",
        "definition": "Angry or violent difference of opinion."
    },
    {
        "word": "dissent",
        "partOfSpeech": "n.",
        "definition": "Disagreement."
    },
    {
        "word": "dissentient",
        "partOfSpeech": "n.",
        "definition": "One who disagrees."
    },
    {
        "word": "dissentious",
        "partOfSpeech": "adj.",
        "definition": "Contentious."
    },
    {
        "word": "dissertation",
        "partOfSpeech": "n.",
        "definition": "Thesis."
    },
    {
        "word": "disservice",
        "partOfSpeech": "n.",
        "definition": "An ill turn."
    },
    {
        "word": "dissever",
        "partOfSpeech": "v.",
        "definition": "To divide."
    },
    {
        "word": "dissimilar",
        "partOfSpeech": "adj.",
        "definition": "Different."
    },
    {
        "word": "dissipate",
        "partOfSpeech": "v.",
        "definition": "To disperse or disappear."
    },
    {
        "word": "dissipation",
        "partOfSpeech": "n.",
        "definition": "The state of being dispersed or scattered."
    },
    {
        "word": "dissolute",
        "partOfSpeech": "adj.",
        "definition": "Lewd."
    },
    {
        "word": "dissolution",
        "partOfSpeech": "n.",
        "definition": "A breaking up of a union of persons."
    },
    {
        "word": "dissolve",
        "partOfSpeech": "v.",
        "definition": "To liquefy or soften, as by heat or moisture."
    },
    {
        "word": "dissonance",
        "partOfSpeech": "n.",
        "definition": "Discord."
    },
    {
        "word": "dissonant",
        "partOfSpeech": "adj.",
        "definition": "Harsh or disagreeable in sound."
    },
    {
        "word": "dissuade",
        "partOfSpeech": "v.",
        "definition": "To change the purpose or alter the plans of by persuasion, counsel, or pleading."
    },
    {
        "word": "dissuasion",
        "partOfSpeech": "n.",
        "definition": "The act of changing the purpose of or altering the plans of through persuasion, or pleading."
    },
    {
        "word": "disyllable",
        "partOfSpeech": "n.",
        "definition": "A word of two syllables."
    },
    {
        "word": "distemper",
        "partOfSpeech": "n.",
        "definition": "A disease or malady."
    },
    {
        "word": "distend",
        "partOfSpeech": "v.",
        "definition": "To stretch out or expand in every direction."
    },
    {
        "word": "distensible",
        "partOfSpeech": "adj.",
        "definition": "Capable of being stretched out or expanded in every direction."
    },
    {
        "word": "distention",
        "partOfSpeech": "n.",
        "definition": "Expansion."
    },
    {
        "word": "distill",
        "partOfSpeech": "v.",
        "definition": "To extract or produce by vaporization and condensation."
    },
    {
        "word": "distillation",
        "partOfSpeech": "n.",
        "definition": "Separation of the more volatile parts of a substance from those less volatile."
    },
    {
        "word": "distiller",
        "partOfSpeech": "n.",
        "definition": "One occupied in the business of distilling alcoholic liquors."
    },
    {
        "word": "distinction",
        "partOfSpeech": "n.",
        "definition": "A note or designation of honor, officially recognizing superiority or success in studies."
    },
    {
        "word": "distort",
        "partOfSpeech": "v.",
        "definition": "To twist into an unnatural or irregular form."
    },
    {
        "word": "distrain",
        "partOfSpeech": "v.",
        "definition": "To subject a person to distress."
    },
    {
        "word": "distrainor",
        "partOfSpeech": "n.",
        "definition": "One who subjects a person to distress."
    },
    {
        "word": "distraught",
        "partOfSpeech": "adj.",
        "definition": "Bewildered."
    },
    {
        "word": "distrust",
        "partOfSpeech": "n.",
        "definition": "Lack of confidence in the power, wisdom, or good intent of any person."
    },
    {
        "word": "disunion",
        "partOfSpeech": "n.",
        "definition": "Separation of relations or interests."
    },
    {
        "word": "diurnal",
        "partOfSpeech": "adj.",
        "definition": "Daily."
    },
    {
        "word": "divagation",
        "partOfSpeech": "n.",
        "definition": "Digression."
    },
    {
        "word": "divergent",
        "partOfSpeech": "adj.",
        "definition": "Tending in different directions."
    },
    {
        "word": "diverse",
        "partOfSpeech": "adj.",
        "definition": "Capable of various forms."
    },
    {
        "word": "diversion",
        "partOfSpeech": "n.",
        "definition": "Pastime."
    },
    {
        "word": "diversity",
        "partOfSpeech": "n.",
        "definition": "Dissimilitude."
    },
    {
        "word": "divert",
        "partOfSpeech": "v.",
        "definition": "To turn from the accustomed course or a line of action already established."
    },
    {
        "word": "divertible",
        "partOfSpeech": "adj.",
        "definition": "Able to be turned from the accustomed course or a line of action already established."
    },
    {
        "word": "divest",
        "partOfSpeech": "v.",
        "definition": "To strip, specifically of clothes, ornaments, or accouterments or disinvestment."
    },
    {
        "word": "divination",
        "partOfSpeech": "n.",
        "definition": "The pretended forecast of future events or discovery of what is lost or hidden."
    },
    {
        "word": "divinity",
        "partOfSpeech": "n.",
        "definition": "The quality or character of being godlike."
    },
    {
        "word": "divisible",
        "partOfSpeech": "adj.",
        "definition": "Capable of being separated into parts."
    },
    {
        "word": "divisor",
        "partOfSpeech": "n.",
        "definition": "That by which a number or quantity is divided."
    },
    {
        "word": "divulge",
        "partOfSpeech": "v.",
        "definition": "To tell or make known, as something previously private or secret."
    },
    {
        "word": "divulgence",
        "partOfSpeech": "n.",
        "definition": "A divulging."
    },
    {
        "word": "docile",
        "partOfSpeech": "adj.",
        "definition": "Easy to manage."
    },
    {
        "word": "docket",
        "partOfSpeech": "n.",
        "definition": "The registry of judgments of a court."
    },
    {
        "word": "doe",
        "partOfSpeech": "n.",
        "definition": "The female of the deer."
    },
    {
        "word": "dogma",
        "partOfSpeech": "n.",
        "definition": "A statement of religious faith or duty formulated by a body claiming authority."
    },
    {
        "word": "dogmatic",
        "partOfSpeech": "adj.",
        "definition": "Making statements without argument or evidence."
    },
    {
        "word": "dogmatize",
        "partOfSpeech": "v.",
        "definition": "To make positive assertions without supporting them by argument or evidence."
    },
    {
        "word": "doleful",
        "partOfSpeech": "adj.",
        "definition": "Melancholy."
    },
    {
        "word": "dolesome",
        "partOfSpeech": "adj.",
        "definition": "Melancholy."
    },
    {
        "word": "dolor",
        "partOfSpeech": "n.",
        "definition": "Lamentation."
    },
    {
        "word": "dolorous",
        "partOfSpeech": "adj.",
        "definition": "Expressing or causing sorrow or pain."
    },
    {
        "word": "domain",
        "partOfSpeech": "n.",
        "definition": "A sphere or field of action or interest."
    },
    {
        "word": "domesticity",
        "partOfSpeech": "n.",
        "definition": "Life in or fondness for one's home and family."
    },
    {
        "word": "domicile",
        "partOfSpeech": "n.",
        "definition": "The place where one lives."
    },
    {
        "word": "dominance",
        "partOfSpeech": "n.",
        "definition": "Ascendancy."
    },
    {
        "word": "dominant",
        "partOfSpeech": "adj.",
        "definition": "Conspicuously prominent."
    },
    {
        "word": "dominate",
        "partOfSpeech": "v.",
        "definition": "To influence controllingly."
    },
    {
        "word": "domination",
        "partOfSpeech": "n.",
        "definition": "Control by the exercise of power or constituted authority."
    },
    {
        "word": "domineer",
        "partOfSpeech": "v.",
        "definition": "To rule with insolence or unnecessary annoyance."
    },
    {
        "word": "donate",
        "partOfSpeech": "v.",
        "definition": "To bestow as a gift, especially for a worthy cause."
    },
    {
        "word": "donator",
        "partOfSpeech": "n.",
        "definition": "One who makes a donation or present."
    },
    {
        "word": "donee",
        "partOfSpeech": "n.",
        "definition": "A person to whom a donation is made."
    },
    {
        "word": "donor",
        "partOfSpeech": "n.",
        "definition": "One who makes a donation or present."
    },
    {
        "word": "dormant",
        "partOfSpeech": "adj.",
        "definition": "Being in a state of or resembling sleep."
    },
    {
        "word": "doublet",
        "partOfSpeech": "n.",
        "definition": "One of a pair of like things."
    },
    {
        "word": "doubly",
        "partOfSpeech": "adv.",
        "definition": "In twofold degree or extent."
    },
    {
        "word": "dowry",
        "partOfSpeech": "n.",
        "definition": "The property which a wife brings to her husband in marriage."
    },
    {
        "word": "drachma",
        "partOfSpeech": "n.",
        "definition": "A modern and an ancient Greek coin."
    },
    {
        "word": "dragnet",
        "partOfSpeech": "n.",
        "definition": "A net to be drawn along the bottom of the water."
    },
    {
        "word": "dragoon",
        "partOfSpeech": "n.",
        "definition": "In the British army, a cavalryman."
    },
    {
        "word": "drainage",
        "partOfSpeech": "n.",
        "definition": "The means of draining collectively, as a system of conduits, trenches, pipes, etc."
    },
    {
        "word": "dramatist",
        "partOfSpeech": "n.",
        "definition": "One who writes plays."
    },
    {
        "word": "dramatize",
        "partOfSpeech": "v.",
        "definition": "To relate or represent in a dramatic or theatrical manner."
    },
    {
        "word": "drastic",
        "partOfSpeech": "adj.",
        "definition": "Acting vigorously."
    },
    {
        "word": "drought",
        "partOfSpeech": "n.",
        "definition": "Dry weather, especially when so long continued as to cause vegetation to wither."
    },
    {
        "word": "drowsy",
        "partOfSpeech": "adj.",
        "definition": "Heavy with sleepiness."
    },
    {
        "word": "drudgery",
        "partOfSpeech": "n.",
        "definition": "Hard and constant work in any menial or dull occupation."
    },
    {
        "word": "dubious",
        "partOfSpeech": "adj.",
        "definition": "Doubtful."
    },
    {
        "word": "duckling",
        "partOfSpeech": "n.",
        "definition": "A young duck."
    },
    {
        "word": "ductile",
        "partOfSpeech": "adj.",
        "definition": "Capable of being drawn out, as into wire or a thread."
    },
    {
        "word": "duet",
        "partOfSpeech": "n.",
        "definition": "A composition for two voices or instruments."
    },
    {
        "word": "dun",
        "partOfSpeech": "v.",
        "definition": "To make a demand or repeated demands on for payment."
    },
    {
        "word": "duplex",
        "partOfSpeech": "adj.",
        "definition": "Having two parts."
    },
    {
        "word": "duplicity",
        "partOfSpeech": "n.",
        "definition": "Double-dealing."
    },
    {
        "word": "durance",
        "partOfSpeech": "n.",
        "definition": "Confinement."
    },
    {
        "word": "duration",
        "partOfSpeech": "n.",
        "definition": "The period of time during which anything lasts."
    },
    {
        "word": "duteous",
        "partOfSpeech": "adj.",
        "definition": "Showing submission to natural superiors."
    },
    {
        "word": "dutiable",
        "partOfSpeech": "adj.",
        "definition": "Subject to a duty, especially a customs duty."
    },
    {
        "word": "dutiful",
        "partOfSpeech": "adj.",
        "definition": "Obedient."
    },
    {
        "word": "dwindle",
        "partOfSpeech": "v.",
        "definition": "To diminish or become less."
    },
    {
        "word": "dyne",
        "partOfSpeech": "n.",
        "definition": "The force which, applied to a mass of one gram for 1 second, would give it a velocity of 1 cm/s."
    },
    {
        "word": "earnest",
        "partOfSpeech": "adj.",
        "definition": "Ardent in spirit and speech."
    },
    {
        "word": "earthenware",
        "partOfSpeech": "n.",
        "definition": "Anything made of clay and baked in a kiln or dried in the sun."
    },
    {
        "word": "eatable",
        "partOfSpeech": "adj.",
        "definition": "Edible."
    },
    {
        "word": "ebullient",
        "partOfSpeech": "adj.",
        "definition": "Showing enthusiasm or exhilaration of feeling."
    },
    {
        "word": "eccentric",
        "partOfSpeech": "adj.",
        "definition": "Peculiar."
    },
    {
        "word": "eccentricity",
        "partOfSpeech": "n.",
        "definition": "Idiosyncrasy."
    },
    {
        "word": "eclipse",
        "partOfSpeech": "n.",
        "definition": "The obstruction of a heavenly body by its entering into the shadow of another body."
    },
    {
        "word": "economize",
        "partOfSpeech": "v.",
        "definition": "To spend sparingly."
    },
    {
        "word": "ecstasy",
        "partOfSpeech": "n.",
        "definition": "Rapturous excitement or exaltation."
    },
    {
        "word": "ecstatic",
        "partOfSpeech": "adj.",
        "definition": "Enraptured."
    },
    {
        "word": "edible",
        "partOfSpeech": "adj.",
        "definition": "Suitable to be eaten."
    },
    {
        "word": "edict",
        "partOfSpeech": "n.",
        "definition": "That which is uttered or proclaimed by authority as a rule of action."
    },
    {
        "word": "edify",
        "partOfSpeech": "v.",
        "definition": "To build up, or strengthen, especially in morals or religion."
    },
    {
        "word": "editorial",
        "partOfSpeech": "n.",
        "definition": "An article in a periodical written by the editor and published as an official argument."
    },
    {
        "word": "educe",
        "partOfSpeech": "v.",
        "definition": "To draw out."
    },
    {
        "word": "efface",
        "partOfSpeech": "v.",
        "definition": "To obliterate."
    },
    {
        "word": "effect",
        "partOfSpeech": "n.",
        "definition": "A consequence."
    },
    {
        "word": "effective",
        "partOfSpeech": "adj.",
        "definition": "Fit for a destined purpose."
    },
    {
        "word": "effectual",
        "partOfSpeech": "adj.",
        "definition": "Efficient."
    },
    {
        "word": "effeminacy",
        "partOfSpeech": "n.",
        "definition": "Womanishness."
    },
    {
        "word": "effeminate",
        "partOfSpeech": "adj.",
        "definition": "Having womanish traits or qualities."
    },
    {
        "word": "effervesce",
        "partOfSpeech": "v.",
        "definition": "To bubble up."
    },
    {
        "word": "effervescent",
        "partOfSpeech": "adj.",
        "definition": "Giving off bubbles of gas."
    },
    {
        "word": "effete",
        "partOfSpeech": "adj.",
        "definition": "Exhausted, as having performed its functions."
    },
    {
        "word": "efficacious",
        "partOfSpeech": "adj.",
        "definition": "Effective."
    },
    {
        "word": "efficacy",
        "partOfSpeech": "n.",
        "definition": "The power to produce an intended effect as shown in the production of it."
    },
    {
        "word": "efficiency",
        "partOfSpeech": "n.",
        "definition": "The state of possessing adequate skill or knowl edge for the performance of a duty."
    },
    {
        "word": "efficient",
        "partOfSpeech": "adj.",
        "definition": "Having and exercising the power to produce effects or results."
    },
    {
        "word": "efflorescence",
        "partOfSpeech": "n.",
        "definition": "The state of being flowery, or a flowery appearance."
    },
    {
        "word": "efflorescent",
        "partOfSpeech": "adj.",
        "definition": "Opening in flower."
    },
    {
        "word": "effluvium",
        "partOfSpeech": "n.",
        "definition": "A noxious or ill-smelling exhalation from decaying or putrefying matter."
    },
    {
        "word": "effrontery",
        "partOfSpeech": "n.",
        "definition": "Unblushing impudence."
    },
    {
        "word": "effulgence",
        "partOfSpeech": "n.",
        "definition": "Splendor."
    },
    {
        "word": "effuse",
        "partOfSpeech": "v.",
        "definition": "To pour forth."
    },
    {
        "word": "effusion",
        "partOfSpeech": "n.",
        "definition": "an outpouring."
    },
    {
        "word": "egoism",
        "partOfSpeech": "n.",
        "definition": "The theory that places man's chief good in the completeness of self."
    },
    {
        "word": "egoist",
        "partOfSpeech": "n.",
        "definition": "One who advocates or practices egoism."
    },
    {
        "word": "egotism",
        "partOfSpeech": "n.",
        "definition": "Self-conceit."
    },
    {
        "word": "egotist",
        "partOfSpeech": "n.",
        "definition": "One given to self-mention or who is constantly telling of his own views and experiences."
    },
    {
        "word": "egregious",
        "partOfSpeech": "adj.",
        "definition": "Extreme."
    },
    {
        "word": "egress",
        "partOfSpeech": "n.",
        "definition": "Any place of exit."
    },
    {
        "word": "eject",
        "partOfSpeech": "v.",
        "definition": "To expel."
    },
    {
        "word": "elapse",
        "partOfSpeech": "v.",
        "definition": "To quietly terminate: said of time."
    },
    {
        "word": "elasticity",
        "partOfSpeech": "n.",
        "definition": "That property of matter by which a body tends to return to a former shape after being changed."
    },
    {
        "word": "electrolysis",
        "partOfSpeech": "n.",
        "definition": "The process of decomposing a chemical compound by the passage of an electric current."
    },
    {
        "word": "electrotype",
        "partOfSpeech": "n.",
        "definition": "A metallic copy of any surface, as a coin."
    },
    {
        "word": "elegy",
        "partOfSpeech": "n.",
        "definition": "A lyric poem lamenting the dead."
    },
    {
        "word": "element",
        "partOfSpeech": "n.",
        "definition": "A component or essential part."
    },
    {
        "word": "elicit",
        "partOfSpeech": "v.",
        "definition": "To educe or extract gradually or without violence."
    },
    {
        "word": "eligible",
        "partOfSpeech": "adj.",
        "definition": "Qualified for selection."
    },
    {
        "word": "eliminate",
        "partOfSpeech": "v.",
        "definition": "To separate and cast aside."
    },
    {
        "word": "Elizabethan",
        "partOfSpeech": "adj.",
        "definition": "Relating to Elizabeth, queen of England, or to her era."
    },
    {
        "word": "elocution",
        "partOfSpeech": "n.",
        "definition": "The art of correct intonation, inflection, and gesture in public speaking or reading."
    },
    {
        "word": "eloquent",
        "partOfSpeech": "adj.",
        "definition": "Having the ability to express emotion or feeling in lofty and impassioned speech."
    },
    {
        "word": "elucidate",
        "partOfSpeech": "v.",
        "definition": "To bring out more clearly the facts concerning."
    },
    {
        "word": "elude",
        "partOfSpeech": "v.",
        "definition": "To evade the search or pursuit of by dexterity or artifice."
    },
    {
        "word": "elusion",
        "partOfSpeech": "n.",
        "definition": "Evasion."
    },
    {
        "word": "emaciate",
        "partOfSpeech": "v.",
        "definition": "To waste away in flesh."
    },
    {
        "word": "emanate",
        "partOfSpeech": "v.",
        "definition": "To flow forth or proceed, as from some source."
    },
    {
        "word": "emancipate",
        "partOfSpeech": "v.",
        "definition": "To release from bondage."
    },
    {
        "word": "embargo",
        "partOfSpeech": "n.",
        "definition": "Authoritative stoppage of foreign commerce or of any special trade."
    },
    {
        "word": "embark",
        "partOfSpeech": "v.",
        "definition": "To make a beginning in some occupation or scheme."
    },
    {
        "word": "embarrass",
        "partOfSpeech": "v.",
        "definition": "To render flustered or agitated."
    },
    {
        "word": "embellish",
        "partOfSpeech": "v.",
        "definition": "To make beautiful or elegant by adding attractive or ornamental features."
    },
    {
        "word": "embezzle",
        "partOfSpeech": "v.",
        "definition": "To misappropriate secretly."
    },
    {
        "word": "emblazon",
        "partOfSpeech": "v.",
        "definition": "To set forth publicly or in glowing terms."
    },
    {
        "word": "emblem",
        "partOfSpeech": "n.",
        "definition": "A symbol."
    },
    {
        "word": "embody",
        "partOfSpeech": "v.",
        "definition": "To express, formulate, or exemplify in a concrete, compact or visible form."
    },
    {
        "word": "embolden",
        "partOfSpeech": "v.",
        "definition": "To give courage to."
    },
    {
        "word": "embolism",
        "partOfSpeech": "n.",
        "definition": "An obstruction or plugging up of an artery or other blood-vessel."
    },
    {
        "word": "embroil",
        "partOfSpeech": "v.",
        "definition": "To involve in dissension or strife."
    },
    {
        "word": "emerge",
        "partOfSpeech": "v.",
        "definition": "To come into view or into existence."
    },
    {
        "word": "emergence",
        "partOfSpeech": "n.",
        "definition": "A coming into view."
    },
    {
        "word": "emergent",
        "partOfSpeech": "adj.",
        "definition": "Coming into view."
    },
    {
        "word": "emeritus",
        "partOfSpeech": "adj.",
        "definition": "Retired from active service but retained to an honorary position."
    },
    {
        "word": "emigrant",
        "partOfSpeech": "n.",
        "definition": "One who moves from one place to settle in another."
    },
    {
        "word": "emigrate",
        "partOfSpeech": "v.",
        "definition": "To go from one country, state, or region for the purpose of settling or residing in another."
    },
    {
        "word": "eminence",
        "partOfSpeech": "n.",
        "definition": "An elevated position with respect to rank, place, character, condition, etc."
    },
    {
        "word": "eminent",
        "partOfSpeech": "adj.",
        "definition": "High in station, merit, or esteem."
    },
    {
        "word": "emit",
        "partOfSpeech": "v.",
        "definition": "To send or give out."
    },
    {
        "word": "emphasis",
        "partOfSpeech": "n.",
        "definition": "Any special impressiveness added to an utterance or act, or stress laid upon some word."
    },
    {
        "word": "emphasize",
        "partOfSpeech": "v.",
        "definition": "To articulate or enunciate with special impressiveness upon a word, or a group of words."
    },
    {
        "word": "emphatic",
        "partOfSpeech": "adj.",
        "definition": "Spoken with any special impressiveness laid upon an act, word, or set of words."
    },
    {
        "word": "employee",
        "partOfSpeech": "n.",
        "definition": "One who works for wages or a salary."
    },
    {
        "word": "employer",
        "partOfSpeech": "n.",
        "definition": "One who uses or engages the services of other persons for pay."
    },
    {
        "word": "emporium",
        "partOfSpeech": "n.",
        "definition": "A bazaar or shop."
    },
    {
        "word": "empower",
        "partOfSpeech": "v.",
        "definition": "To delegate authority to."
    },
    {
        "word": "emulate",
        "partOfSpeech": "v.",
        "definition": "To imitate with intent to equal or surpass."
    },
    {
        "word": "enact",
        "partOfSpeech": "v.",
        "definition": "To make into law, as by legislative act."
    },
    {
        "word": "enamor",
        "partOfSpeech": "v.",
        "definition": "To inspire with ardent love."
    },
    {
        "word": "encamp",
        "partOfSpeech": "v.",
        "definition": "To pitch tents for a resting-place."
    },
    {
        "word": "encomium",
        "partOfSpeech": "n.",
        "definition": "A formal or discriminating expression of praise."
    },
    {
        "word": "encompass",
        "partOfSpeech": "v.",
        "definition": "To encircle."
    },
    {
        "word": "encore",
        "partOfSpeech": "n.",
        "definition": "The call for a repetition, as of some part of a play or performance."
    },
    {
        "word": "encourage",
        "partOfSpeech": "v.",
        "definition": "To inspire with courage, hope, or strength of mind."
    },
    {
        "word": "encroach",
        "partOfSpeech": "v.",
        "definition": "To invade partially or insidiously and appropriate the possessions of another."
    },
    {
        "word": "encumber",
        "partOfSpeech": "v.",
        "definition": "To impede with obstacles."
    },
    {
        "word": "encyclical",
        "partOfSpeech": "adj.",
        "definition": "Intended for general circulation."
    },
    {
        "word": "encyclopedia",
        "partOfSpeech": "n.",
        "definition": "A work containing information on subjects, or exhaustive of one subject."
    },
    {
        "word": "endanger",
        "partOfSpeech": "v.",
        "definition": "To expose to peril."
    },
    {
        "word": "endear",
        "partOfSpeech": "v.",
        "definition": "To cause to be loved."
    },
    {
        "word": "endemic",
        "partOfSpeech": "adj.",
        "definition": "Peculiar to some specified country or people."
    },
    {
        "word": "endue",
        "partOfSpeech": "v.",
        "definition": "To endow with some quality, gi ft, or grace, usually spiritual."
    },
    {
        "word": "endurable",
        "partOfSpeech": "adj.",
        "definition": "Tolerable."
    },
    {
        "word": "endurance",
        "partOfSpeech": "n.",
        "definition": "The ability to suffer pain, distress, hardship, or stress of any kind without succumbing."
    },
    {
        "word": "energetic",
        "partOfSpeech": "adj.",
        "definition": "Working vigorously."
    },
    {
        "word": "enervate",
        "partOfSpeech": "v.",
        "definition": "To render ineffective or inoperative."
    },
    {
        "word": "enfeeble",
        "partOfSpeech": "v.",
        "definition": "To debilitate."
    },
    {
        "word": "enfranchise",
        "partOfSpeech": "v.",
        "definition": "To endow with a privilege, especially with the right to vote."
    },
    {
        "word": "engender",
        "partOfSpeech": "v.",
        "definition": "To produce."
    },
    {
        "word": "engrave",
        "partOfSpeech": "v.",
        "definition": "To cut or carve in or upon some surface."
    },
    {
        "word": "engross",
        "partOfSpeech": "v.",
        "definition": "To occupy completely."
    },
    {
        "word": "enhance",
        "partOfSpeech": "v.",
        "definition": "To intensify."
    },
    {
        "word": "enigma",
        "partOfSpeech": "n.",
        "definition": "A riddle."
    },
    {
        "word": "enjoin",
        "partOfSpeech": "v.",
        "definition": "To command."
    },
    {
        "word": "enkindle",
        "partOfSpeech": "v.",
        "definition": "To set on fire."
    },
    {
        "word": "enlighten",
        "partOfSpeech": "v.",
        "definition": "To cause to see clearly."
    },
    {
        "word": "enlist",
        "partOfSpeech": "v.",
        "definition": "To enter voluntarily the military service by formal enrollment."
    },
    {
        "word": "enmity",
        "partOfSpeech": "n.",
        "definition": "Hatred."
    },
    {
        "word": "ennoble",
        "partOfSpeech": "v.",
        "definition": "To dignify."
    },
    {
        "word": "enormity",
        "partOfSpeech": "n.",
        "definition": "Immensity."
    },
    {
        "word": "enormous",
        "partOfSpeech": "adj.",
        "definition": "Gigantic."
    },
    {
        "word": "enrage",
        "partOfSpeech": "v.",
        "definition": "To infuriate."
    },
    {
        "word": "enrapture",
        "partOfSpeech": "v.",
        "definition": "To delight extravagantly or intensely."
    },
    {
        "word": "enshrine",
        "partOfSpeech": "v.",
        "definition": "To keep sacred."
    },
    {
        "word": "ensnare",
        "partOfSpeech": "v.",
        "definition": "To entrap."
    },
    {
        "word": "entail",
        "partOfSpeech": "v.",
        "definition": "To involve; necessitate."
    },
    {
        "word": "entangle",
        "partOfSpeech": "v.",
        "definition": "To involve in difficulties, confusion, or complications."
    },
    {
        "word": "enthrall",
        "partOfSpeech": "v.",
        "definition": "To bring or hold under any overmastering influence."
    },
    {
        "word": "enthrone",
        "partOfSpeech": "v.",
        "definition": "To invest with sovereign power."
    },
    {
        "word": "enthuse",
        "partOfSpeech": "v.",
        "definition": "To yield to or display intense and rapturous feeling."
    },
    {
        "word": "enthusiastic",
        "partOfSpeech": "adj.",
        "definition": "Full of zeal and fervor."
    },
    {
        "word": "entirety",
        "partOfSpeech": "n.",
        "definition": "A complete thing."
    },
    {
        "word": "entomology",
        "partOfSpeech": "n.",
        "definition": "The branch of zoology that treats of insects."
    },
    {
        "word": "entrails",
        "partOfSpeech": "n.",
        "definition": "pl. The internal parts of an animal."
    },
    {
        "word": "entreaty",
        "partOfSpeech": "n.",
        "definition": "An earnest request."
    },
    {
        "word": "entree",
        "partOfSpeech": "n.",
        "definition": "The act of entering."
    },
    {
        "word": "entrench",
        "partOfSpeech": "v.",
        "definition": "To fortify or protect, as with a trench or ditch and wall."
    },
    {
        "word": "entwine",
        "partOfSpeech": "v.",
        "definition": "To interweave."
    },
    {
        "word": "enumerate",
        "partOfSpeech": "v.",
        "definition": "To name one by one."
    },
    {
        "word": "epic",
        "partOfSpeech": "n.",
        "definition": "A poem celebrating in formal verse the mythical achievements of great personages, heroes, etc."
    },
    {
        "word": "epicure",
        "partOfSpeech": "n.",
        "definition": "One who cultivates a delicate taste for eating and drinking."
    },
    {
        "word": "Epicurean",
        "partOfSpeech": "adj.",
        "definition": "Indulging, ministering, or pertaining to daintiness of appetite."
    },
    {
        "word": "epicycle",
        "partOfSpeech": "n.",
        "definition": "A circle that rolls upon the external or internal circumference of another circle."
    },
    {
        "word": "epicycloid",
        "partOfSpeech": "n.",
        "definition": "A curve traced by a point on the circumference of a circle which rolls upon another circle."
    },
    {
        "word": "epidemic",
        "partOfSpeech": "n.",
        "definition": "Wide-spread occurrence of a disease in a certain region."
    },
    {
        "word": "epidermis",
        "partOfSpeech": "n.",
        "definition": "The outer skin."
    },
    {
        "word": "epigram",
        "partOfSpeech": "n.",
        "definition": "A pithy phrasing of a shrewd observation."
    },
    {
        "word": "epilogue",
        "partOfSpeech": "n.",
        "definition": "The close of a narrative or dramatic poem."
    },
    {
        "word": "epiphany",
        "partOfSpeech": "n.",
        "definition": "Any appearance or bodily manifestation of a deity."
    },
    {
        "word": "episode",
        "partOfSpeech": "n.",
        "definition": "An incident or story in a literary work, separable from yet growing out of it."
    },
    {
        "word": "epitaph",
        "partOfSpeech": "n.",
        "definition": "An inscription on a tomb or monument in honor or in memory of the dead."
    },
    {
        "word": "epithet",
        "partOfSpeech": "n.",
        "definition": "Word used adjectivally to describe some quality or attribute of is objects, as in “Father Aeneas.”"
    },
    {
        "word": "epitome",
        "partOfSpeech": "n.",
        "definition": "A simplified representation."
    },
    {
        "word": "epizootic",
        "partOfSpeech": "adj.",
        "definition": "Prevailing among animals."
    },
    {
        "word": "epoch",
        "partOfSpeech": "n.",
        "definition": "A interval of time, memorable for extraordinary events."
    },
    {
        "word": "epode",
        "partOfSpeech": "n.",
        "definition": "A species of lyric poems."
    },
    {
        "word": "equalize",
        "partOfSpeech": "v.",
        "definition": "To render uniform."
    },
    {
        "word": "equanimity",
        "partOfSpeech": "n.",
        "definition": "Evenness of mind or temper."
    },
    {
        "word": "equestrian",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to horses or horsemanship."
    },
    {
        "word": "equilibrium",
        "partOfSpeech": "n.",
        "definition": "A state of balance."
    },
    {
        "word": "equitable",
        "partOfSpeech": "adj.",
        "definition": "Characterized by fairness."
    },
    {
        "word": "equity",
        "partOfSpeech": "n.",
        "definition": "Fairness or impartiality."
    },
    {
        "word": "equivalent",
        "partOfSpeech": "adj.",
        "definition": "Equal in value, force, meaning, or the like."
    },
    {
        "word": "equivocal",
        "partOfSpeech": "adj.",
        "definition": "Ambiguous."
    },
    {
        "word": "equivocate",
        "partOfSpeech": "v.",
        "definition": "To use words of double meaning."
    },
    {
        "word": "eradicate",
        "partOfSpeech": "v.",
        "definition": "To destroy thoroughly."
    },
    {
        "word": "errant",
        "partOfSpeech": "adj.",
        "definition": "Roving or wandering, as in search of adventure or opportunity for gallant deeds."
    },
    {
        "word": "erratic",
        "partOfSpeech": "adj.",
        "definition": "Irregular."
    },
    {
        "word": "erroneous",
        "partOfSpeech": "adj.",
        "definition": "Incorrect."
    },
    {
        "word": "erudite",
        "partOfSpeech": "adj.",
        "definition": "Very-learned."
    },
    {
        "word": "erudition",
        "partOfSpeech": "n.",
        "definition": "Extensive knowledge of literature, history, language, etc."
    },
    {
        "word": "eschew",
        "partOfSpeech": "v.",
        "definition": "To keep clear of."
    },
    {
        "word": "espy",
        "partOfSpeech": "v.",
        "definition": "To keep close watch."
    },
    {
        "word": "esquire",
        "partOfSpeech": "n.",
        "definition": "A title of dignity, office, or courtesy."
    },
    {
        "word": "essence",
        "partOfSpeech": "n.",
        "definition": "That which makes a thing to be what it is."
    },
    {
        "word": "esthetic",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to beauty, taste, or the fine arts."
    },
    {
        "word": "estimable",
        "partOfSpeech": "adj.",
        "definition": "Worthy of respect."
    },
    {
        "word": "estrange",
        "partOfSpeech": "v.",
        "definition": "To alienate."
    },
    {
        "word": "estuary",
        "partOfSpeech": "n.",
        "definition": "A wide lower part of a tidal river. et cetera Latin. And so forth."
    },
    {
        "word": "eugenic",
        "partOfSpeech": "adj.",
        "definition": "Relating to the development and improvement of race."
    },
    {
        "word": "eulogize",
        "partOfSpeech": "v.",
        "definition": "To speak or write a laudation of a person's life or character."
    },
    {
        "word": "eulogy",
        "partOfSpeech": "n.",
        "definition": "A spoken or written laudation of a person's life or character."
    },
    {
        "word": "euphemism",
        "partOfSpeech": "n.",
        "definition": "A figure of speech by which a phrase less offensive is substituted."
    },
    {
        "word": "euphonious",
        "partOfSpeech": "adj.",
        "definition": "Characterized by agreeableness of sound."
    },
    {
        "word": "euphony",
        "partOfSpeech": "n.",
        "definition": "Agreeableness of sound. eureka Greek. I have found it."
    },
    {
        "word": "evade",
        "partOfSpeech": "v.",
        "definition": "To avoid by artifice."
    },
    {
        "word": "evanesce",
        "partOfSpeech": "v.",
        "definition": "To vanish gradually."
    },
    {
        "word": "evanescent",
        "partOfSpeech": "adj.",
        "definition": "Fleeting."
    },
    {
        "word": "evangelical",
        "partOfSpeech": "adj.",
        "definition": "Seeking the conversion of sinners."
    },
    {
        "word": "evangelist",
        "partOfSpeech": "n.",
        "definition": "A preacher who goes from place to place holding services."
    },
    {
        "word": "evasion",
        "partOfSpeech": "n.",
        "definition": "Escape."
    },
    {
        "word": "eventual",
        "partOfSpeech": "adj.",
        "definition": "Ultimate."
    },
    {
        "word": "evert",
        "partOfSpeech": "v.",
        "definition": "To turn inside out."
    },
    {
        "word": "evict",
        "partOfSpeech": "v.",
        "definition": "To dispossess pursuant to judicial decree."
    },
    {
        "word": "evidential",
        "partOfSpeech": "adj.",
        "definition": "Indicative."
    },
    {
        "word": "evince",
        "partOfSpeech": "v.",
        "definition": "To make manifest or evident."
    },
    {
        "word": "evoke",
        "partOfSpeech": "v.",
        "definition": "To call or summon forth."
    },
    {
        "word": "evolution",
        "partOfSpeech": "n.",
        "definition": "Development or growth."
    },
    {
        "word": "evolve",
        "partOfSpeech": "v.",
        "definition": "To unfold or expand."
    },
    {
        "word": "exacerbate",
        "partOfSpeech": "v.",
        "definition": "To make more sharp, severe, or virulent."
    },
    {
        "word": "exaggerate",
        "partOfSpeech": "v.",
        "definition": "To overstate."
    },
    {
        "word": "exasperate",
        "partOfSpeech": "v.",
        "definition": "To excite great anger in."
    },
    {
        "word": "excavate",
        "partOfSpeech": "v.",
        "definition": "To remove by digging or scooping out."
    },
    {
        "word": "exceed",
        "partOfSpeech": "v.",
        "definition": "To go beyond, as in measure, quality, value, action, power, skill, etc."
    },
    {
        "word": "excel",
        "partOfSpeech": "v.",
        "definition": "To be superior or distinguished."
    },
    {
        "word": "excellence",
        "partOfSpeech": "n.",
        "definition": "Possession of eminently or unusually good qualities."
    },
    {
        "word": "excellency",
        "partOfSpeech": "n.",
        "definition": "A title of honor bestowed upon various high officials."
    },
    {
        "word": "excellent",
        "partOfSpeech": "adj.",
        "definition": "Possessing distinguished merit."
    },
    {
        "word": "excerpt",
        "partOfSpeech": "n.",
        "definition": "An extract or selection from written or printed matter."
    },
    {
        "word": "excess",
        "partOfSpeech": "n.",
        "definition": "That which passes the ordinary, proper, or required limit, measure, or experience."
    },
    {
        "word": "excitable",
        "partOfSpeech": "adj.",
        "definition": "Nervously high-strung."
    },
    {
        "word": "excitation",
        "partOfSpeech": "n.",
        "definition": "Intensified emotion or action."
    },
    {
        "word": "exclamation",
        "partOfSpeech": "n.",
        "definition": "An abrupt or emphatic expression of thought or of feeling."
    },
    {
        "word": "exclude",
        "partOfSpeech": "v.",
        "definition": "To shut out purposely or forcibly."
    },
    {
        "word": "exclusion",
        "partOfSpeech": "n.",
        "definition": "Non-admission."
    },
    {
        "word": "excrescence",
        "partOfSpeech": "n.",
        "definition": "Any unnatural addition, outgrowth, or development."
    },
    {
        "word": "excretion",
        "partOfSpeech": "n.",
        "definition": "The getting rid of waste matter."
    },
    {
        "word": "excruciate",
        "partOfSpeech": "v.",
        "definition": "To inflict severe pain or agony upon."
    },
    {
        "word": "excursion",
        "partOfSpeech": "n.",
        "definition": "A journey."
    },
    {
        "word": "excusable",
        "partOfSpeech": "adj.",
        "definition": "Justifiable."
    },
    {
        "word": "execrable",
        "partOfSpeech": "adj.",
        "definition": "Abominable."
    },
    {
        "word": "execration",
        "partOfSpeech": "n.",
        "definition": "An accursed thing."
    },
    {
        "word": "executor",
        "partOfSpeech": "n.",
        "definition": "A person nominated by the will of another to execute the will."
    },
    {
        "word": "exegesis",
        "partOfSpeech": "n.",
        "definition": "Biblical exposition or interpretation."
    },
    {
        "word": "exemplar",
        "partOfSpeech": "n.",
        "definition": "A model, pattern, or original to be copied or imitated."
    },
    {
        "word": "exemplary",
        "partOfSpeech": "adj.",
        "definition": "Fitted to serve as a model or example worthy of imitation."
    },
    {
        "word": "exemplify",
        "partOfSpeech": "v.",
        "definition": "To show by example."
    },
    {
        "word": "exempt",
        "partOfSpeech": "adj.",
        "definition": "Free, clear, or released, as from some liability, or restriction affecting others."
    },
    {
        "word": "exert",
        "partOfSpeech": "v.",
        "definition": "To make an effort."
    },
    {
        "word": "exhale",
        "partOfSpeech": "v.",
        "definition": "To breathe forth."
    },
    {
        "word": "exhaust",
        "partOfSpeech": "v.",
        "definition": "To empty by draining off the contents."
    },
    {
        "word": "exhaustible",
        "partOfSpeech": "adj.",
        "definition": "Causing or tending to cause exhaustion."
    },
    {
        "word": "exhaustion",
        "partOfSpeech": "n.",
        "definition": "Deprivation of strength or energy."
    },
    {
        "word": "exhaustive",
        "partOfSpeech": "adj.",
        "definition": "Thorough and complete in execution."
    },
    {
        "word": "exhilarate",
        "partOfSpeech": "v.",
        "definition": "To fill with high or cheerful spirits."
    },
    {
        "word": "exhume",
        "partOfSpeech": "v.",
        "definition": "To dig out of the earth (what has been buried)."
    },
    {
        "word": "exigency",
        "partOfSpeech": "n.",
        "definition": "A critical period or condition."
    },
    {
        "word": "exigent",
        "partOfSpeech": "adj.",
        "definition": "Urgent."
    },
    {
        "word": "existence",
        "partOfSpeech": "n.",
        "definition": "Possession or continuance of being."
    },
    {
        "word": "exit",
        "partOfSpeech": "n.",
        "definition": "A way or passage out."
    },
    {
        "word": "exodus",
        "partOfSpeech": "n.",
        "definition": "A going forth or departure from a place or country, especially of many people."
    },
    {
        "word": "exonerate",
        "partOfSpeech": "v.",
        "definition": "To relieve or vindicate from accusation, imputation, or blame."
    },
    {
        "word": "exorbitance",
        "partOfSpeech": "n.",
        "definition": "Extravagance or enormity."
    },
    {
        "word": "exorbitant",
        "partOfSpeech": "adj.",
        "definition": "Going beyond usual and proper limits."
    },
    {
        "word": "exorcise",
        "partOfSpeech": "v.",
        "definition": "To cast or drive out by religious or magical means."
    },
    {
        "word": "exotic",
        "partOfSpeech": "adj.",
        "definition": "Foreign."
    },
    {
        "word": "expand",
        "partOfSpeech": "v.",
        "definition": "To increase in range or scope."
    },
    {
        "word": "expanse",
        "partOfSpeech": "n.",
        "definition": "A continuous area or stretch."
    },
    {
        "word": "expansion",
        "partOfSpeech": "n.",
        "definition": "Increase of amount, size, scope, or the like."
    },
    {
        "word": "expatriate",
        "partOfSpeech": "v.",
        "definition": "To drive from one's own country."
    },
    {
        "word": "expect",
        "partOfSpeech": "v.",
        "definition": "To look forward to as certain or probable."
    },
    {
        "word": "expectancy",
        "partOfSpeech": "n.",
        "definition": "The act or state of looking forward to as certain or probable."
    },
    {
        "word": "expectorate",
        "partOfSpeech": "v.",
        "definition": "To cough up and spit forth."
    },
    {
        "word": "expediency",
        "partOfSpeech": "n.",
        "definition": "Fitness to meet the requirements of a particular case."
    },
    {
        "word": "expedient",
        "partOfSpeech": "adj.",
        "definition": "Contributing to personal advantage."
    },
    {
        "word": "expedite",
        "partOfSpeech": "v.",
        "definition": "To hasten the movement or progress of."
    },
    {
        "word": "expeditious",
        "partOfSpeech": "adj.",
        "definition": "Speedy."
    },
    {
        "word": "expend",
        "partOfSpeech": "v.",
        "definition": "To spend."
    },
    {
        "word": "expense",
        "partOfSpeech": "n.",
        "definition": "The laying out or expending or money or other resources, as time or strength."
    },
    {
        "word": "expiate",
        "partOfSpeech": "v.",
        "definition": "To make satisfaction or amends for."
    },
    {
        "word": "explicate",
        "partOfSpeech": "v.",
        "definition": "To clear from involvement."
    },
    {
        "word": "explicit",
        "partOfSpeech": "adj.",
        "definition": "Definite."
    },
    {
        "word": "explode",
        "partOfSpeech": "v.",
        "definition": "To cause to burst in pieces by force from within."
    },
    {
        "word": "explosion",
        "partOfSpeech": "n.",
        "definition": "A sudden and violent outbreak."
    },
    {
        "word": "explosive",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to a sudden and violent outbreak."
    },
    {
        "word": "exposition",
        "partOfSpeech": "n.",
        "definition": "Formal presentation."
    },
    {
        "word": "expository",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to a formal presentation."
    },
    {
        "word": "expostulate",
        "partOfSpeech": "v.",
        "definition": "To discuss."
    },
    {
        "word": "exposure",
        "partOfSpeech": "n.",
        "definition": "An open situation or position in relation to the sun, elements, or points of the compass."
    },
    {
        "word": "expressive",
        "partOfSpeech": "adj.",
        "definition": "Full of meaning."
    },
    {
        "word": "expulsion",
        "partOfSpeech": "n.",
        "definition": "Forcible ejection."
    },
    {
        "word": "extant",
        "partOfSpeech": "adj.",
        "definition": "Still existing and known."
    },
    {
        "word": "extemporaneous",
        "partOfSpeech": "adj.",
        "definition": "Done or made without much or any preparation."
    },
    {
        "word": "extempore",
        "partOfSpeech": "adv.",
        "definition": "Without studied or special preparation."
    },
    {
        "word": "extensible",
        "partOfSpeech": "adj.",
        "definition": "Capable of being thrust out."
    },
    {
        "word": "extension",
        "partOfSpeech": "n.",
        "definition": "A reaching or stretching out, as in space, time or scope."
    },
    {
        "word": "extensive",
        "partOfSpeech": "adj.",
        "definition": "Extended widely in space, time, or scope."
    },
    {
        "word": "extensor",
        "partOfSpeech": "n.",
        "definition": "A muscle that causes extension."
    },
    {
        "word": "extenuate",
        "partOfSpeech": "v.",
        "definition": "To diminish the gravity or importance of."
    },
    {
        "word": "exterior",
        "partOfSpeech": "n.",
        "definition": "That which is outside."
    },
    {
        "word": "external",
        "partOfSpeech": "n.",
        "definition": "Anything relating or belonging to the outside."
    },
    {
        "word": "extinct",
        "partOfSpeech": "adj.",
        "definition": "Being no longer in existence."
    },
    {
        "word": "extinguish",
        "partOfSpeech": "v.",
        "definition": "To render extinct."
    },
    {
        "word": "extol",
        "partOfSpeech": "v.",
        "definition": "To praise in the highest terms."
    },
    {
        "word": "extort",
        "partOfSpeech": "v.",
        "definition": "To obtain by violence, threats, compulsion, or the subjection of another to some necessity."
    },
    {
        "word": "extortion",
        "partOfSpeech": "n.",
        "definition": "The practice of obtaining by violence or compulsion."
    },
    {
        "word": "extradite",
        "partOfSpeech": "v.",
        "definition": "To surrender the custody of."
    },
    {
        "word": "extradition",
        "partOfSpeech": "n.",
        "definition": "The surrender by a government of a person accused of crime to the justice of another government."
    },
    {
        "word": "extrajudicial",
        "partOfSpeech": "adj.",
        "definition": "Happening out of court."
    },
    {
        "word": "extraneous",
        "partOfSpeech": "adj.",
        "definition": "Having no essential relation to a subject."
    },
    {
        "word": "extraordinary",
        "partOfSpeech": "adj.",
        "definition": "Unusual."
    },
    {
        "word": "extravagance",
        "partOfSpeech": "n.",
        "definition": "Undue expenditure of money."
    },
    {
        "word": "extravagant",
        "partOfSpeech": "adj.",
        "definition": "Needlessly free or lavish in expenditure."
    },
    {
        "word": "extremist",
        "partOfSpeech": "n.",
        "definition": "One who supports extreme measures or holds extreme views."
    },
    {
        "word": "extremity",
        "partOfSpeech": "n.",
        "definition": "The utmost point, side, or border, or that farthest removed from a mean position."
    },
    {
        "word": "extricate",
        "partOfSpeech": "v.",
        "definition": "Disentangle."
    },
    {
        "word": "extrude",
        "partOfSpeech": "v.",
        "definition": "To drive out or away."
    },
    {
        "word": "exuberance",
        "partOfSpeech": "n.",
        "definition": "Rich supply."
    },
    {
        "word": "exuberant",
        "partOfSpeech": "adj.",
        "definition": "Marked by great plentifulness."
    },
    {
        "word": "fabricate",
        "partOfSpeech": "v.",
        "definition": "To invent fancifully or falsely."
    },
    {
        "word": "fabulous",
        "partOfSpeech": "adj.",
        "definition": "Incredible."
    },
    {
        "word": "facet",
        "partOfSpeech": "n.",
        "definition": "One of the small triangular plane surfaces of a diamond or other gem."
    },
    {
        "word": "facetious",
        "partOfSpeech": "adj.",
        "definition": "Amusing."
    },
    {
        "word": "facial",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the face."
    },
    {
        "word": "facile",
        "partOfSpeech": "adj.",
        "definition": "Not difficult to do."
    },
    {
        "word": "facilitate",
        "partOfSpeech": "v.",
        "definition": "To make more easy."
    },
    {
        "word": "facility",
        "partOfSpeech": "n.",
        "definition": "Ease."
    },
    {
        "word": "facsimile",
        "partOfSpeech": "n.",
        "definition": "An exact copy or reproduction."
    },
    {
        "word": "faction",
        "partOfSpeech": "n.",
        "definition": "A number of persons combined for a common purpose."
    },
    {
        "word": "factious",
        "partOfSpeech": "adj.",
        "definition": "Turbulent."
    },
    {
        "word": "fallacious",
        "partOfSpeech": "adj.",
        "definition": "Illogical."
    },
    {
        "word": "fallacy",
        "partOfSpeech": "n.",
        "definition": "Any unsound or delusive mode of reasoning, or anything based on such reasoning."
    },
    {
        "word": "fallible",
        "partOfSpeech": "adj.",
        "definition": "Capable of erring."
    },
    {
        "word": "fallow",
        "partOfSpeech": "n.",
        "definition": "Land broken up and left to become mellow or to rest."
    },
    {
        "word": "famish",
        "partOfSpeech": "v.",
        "definition": "To suffer extremity of hunger or thirst."
    },
    {
        "word": "fanatic",
        "partOfSpeech": "n.",
        "definition": "A religious zealot."
    },
    {
        "word": "fancier",
        "partOfSpeech": "n.",
        "definition": "One having a taste for or interest in special objects."
    },
    {
        "word": "fanciless",
        "partOfSpeech": "adj.",
        "definition": "Unimaginative."
    },
    {
        "word": "fastidious",
        "partOfSpeech": "adj.",
        "definition": "Hard to please."
    },
    {
        "word": "fathom",
        "partOfSpeech": "n.",
        "definition": "A measure of length, 6 feet."
    },
    {
        "word": "fatuous",
        "partOfSpeech": "adj.",
        "definition": "Idiotic"
    },
    {
        "word": "faulty",
        "partOfSpeech": "adj.",
        "definition": "Imperfect."
    },
    {
        "word": "faun",
        "partOfSpeech": "n.",
        "definition": "One of a class of deities of the woods and herds represented as half human, with goats feet."
    },
    {
        "word": "fawn",
        "partOfSpeech": "n.",
        "definition": "A young deer."
    },
    {
        "word": "fealty",
        "partOfSpeech": "n.",
        "definition": "Loyalty."
    },
    {
        "word": "feasible",
        "partOfSpeech": "adj.",
        "definition": "That may be done, performed, or effected; practicable."
    },
    {
        "word": "federate",
        "partOfSpeech": "v.",
        "definition": "To league together."
    },
    {
        "word": "feint",
        "partOfSpeech": "n.",
        "definition": "Any sham, pretense, or deceptive movement."
    },
    {
        "word": "felicitate",
        "partOfSpeech": "v.",
        "definition": "To wish joy or happiness to, especially in view of a coming event."
    },
    {
        "word": "felicity",
        "partOfSpeech": "n.",
        "definition": "A state of well-founded happiness."
    },
    {
        "word": "felon",
        "partOfSpeech": "n.",
        "definition": "A criminal or depraved person."
    },
    {
        "word": "felonious",
        "partOfSpeech": "adj.",
        "definition": "Showing criminal or evil purpose."
    },
    {
        "word": "felony",
        "partOfSpeech": "n.",
        "definition": "One of the highest class of offenses, and punishable with death or imprisonment."
    },
    {
        "word": "feminine",
        "partOfSpeech": "adj.",
        "definition": "Characteristic of woman or womankind."
    },
    {
        "word": "fernery",
        "partOfSpeech": "n.",
        "definition": "A place in which ferns are grown."
    },
    {
        "word": "ferocious",
        "partOfSpeech": "adj.",
        "definition": "Of a wild, fierce, and savage nature."
    },
    {
        "word": "ferocity",
        "partOfSpeech": "n.",
        "definition": "Savageness."
    },
    {
        "word": "fervent",
        "partOfSpeech": "adj.",
        "definition": "Ardent in feeling."
    },
    {
        "word": "fervid",
        "partOfSpeech": "adj.",
        "definition": "Intense."
    },
    {
        "word": "fervor",
        "partOfSpeech": "n.",
        "definition": "Ardor or intensity of feeling."
    },
    {
        "word": "festal",
        "partOfSpeech": "adj.",
        "definition": "Joyous."
    },
    {
        "word": "festive",
        "partOfSpeech": "adj.",
        "definition": "Merry."
    },
    {
        "word": "fete",
        "partOfSpeech": "n.",
        "definition": "A festival or feast."
    },
    {
        "word": "fetus",
        "partOfSpeech": "n.",
        "definition": "The young in the womb or in the egg."
    },
    {
        "word": "feudal",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the relation of lord and vassal."
    },
    {
        "word": "feudalism",
        "partOfSpeech": "n.",
        "definition": "The feudal system."
    },
    {
        "word": "fez",
        "partOfSpeech": "n.",
        "definition": "A brimless felt cap in the shape of a truncated cone, usually red with a black tassel."
    },
    {
        "word": "fiasco",
        "partOfSpeech": "n.",
        "definition": "A complete or humiliating failure."
    },
    {
        "word": "fickle",
        "partOfSpeech": "adj.",
        "definition": "Unduly changeable in feeling, judgment, or purpose."
    },
    {
        "word": "fictitious",
        "partOfSpeech": "adj.",
        "definition": "Created or formed by the imagination."
    },
    {
        "word": "fidelity",
        "partOfSpeech": "n.",
        "definition": "Loyalty."
    },
    {
        "word": "fiducial",
        "partOfSpeech": "adj.",
        "definition": "Indicative of faith or trust."
    },
    {
        "word": "fief",
        "partOfSpeech": "n.",
        "definition": "A landed estate held under feudal tenure."
    },
    {
        "word": "filibuster",
        "partOfSpeech": "n.",
        "definition": "One who attempts to obstruct legislation."
    },
    {
        "word": "finale",
        "partOfSpeech": "n.",
        "definition": "Concluding performance."
    },
    {
        "word": "finality",
        "partOfSpeech": "n.",
        "definition": "The state or quality of being final or complete."
    },
    {
        "word": "finally",
        "partOfSpeech": "adv.",
        "definition": "At last."
    },
    {
        "word": "financial",
        "partOfSpeech": "adj.",
        "definition": "Monetary."
    },
    {
        "word": "financier",
        "partOfSpeech": "n.",
        "definition": "One skilled in or occupied with financial affairs or operations."
    },
    {
        "word": "finery",
        "partOfSpeech": "n.",
        "definition": "That which is used to decorate the person or dress."
    },
    {
        "word": "finesse",
        "partOfSpeech": "n.",
        "definition": "Subtle contrivance used to gain a point."
    },
    {
        "word": "finite",
        "partOfSpeech": "adj.",
        "definition": "Limited."
    },
    {
        "word": "fiscal",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the treasury or public finances of a government."
    },
    {
        "word": "fishmonger",
        "partOfSpeech": "n.",
        "definition": "One who sells fish."
    },
    {
        "word": "fissure",
        "partOfSpeech": "n.",
        "definition": "A crack or crack-like depression."
    },
    {
        "word": "fitful",
        "partOfSpeech": "adj.",
        "definition": "Spasmodic."
    },
    {
        "word": "fixture",
        "partOfSpeech": "n.",
        "definition": "One who or that which is expected to remain permanently in its position."
    },
    {
        "word": "flag-officer",
        "partOfSpeech": "n.",
        "definition": "The captain of a flag-ship."
    },
    {
        "word": "flagrant",
        "partOfSpeech": "adj.",
        "definition": "Openly scandalous."
    },
    {
        "word": "flamboyant",
        "partOfSpeech": "adj.",
        "definition": "Characterized by extravagance and in general by want of good taste."
    },
    {
        "word": "flatulence",
        "partOfSpeech": "n.",
        "definition": "Accumulation of gas in the stomach and bowels."
    },
    {
        "word": "flection",
        "partOfSpeech": "n.",
        "definition": "The act of bending."
    },
    {
        "word": "fledgling",
        "partOfSpeech": "n.",
        "definition": "A young bird."
    },
    {
        "word": "flexible",
        "partOfSpeech": "adj.",
        "definition": "Pliable."
    },
    {
        "word": "flimsy",
        "partOfSpeech": "adj.",
        "definition": "Thin and weak."
    },
    {
        "word": "flippant",
        "partOfSpeech": "adj.",
        "definition": "Having a light, pert, trifling disposition."
    },
    {
        "word": "floe",
        "partOfSpeech": "n.",
        "definition": "A collection of tabular masses of floating polar ice."
    },
    {
        "word": "flora",
        "partOfSpeech": "n.",
        "definition": "The aggregate of plants growing without cultivation in a district."
    },
    {
        "word": "floral",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to flowers."
    },
    {
        "word": "florid",
        "partOfSpeech": "adj.",
        "definition": "Flushed with red."
    },
    {
        "word": "florist",
        "partOfSpeech": "n.",
        "definition": "A dealer in flowers."
    },
    {
        "word": "fluctuate",
        "partOfSpeech": "v.",
        "definition": "To pass backward and forward irregularly from one state or degree to another."
    },
    {
        "word": "fluctuation",
        "partOfSpeech": "n.",
        "definition": "Frequent irregular change back and forth from one state or degree to another."
    },
    {
        "word": "flue",
        "partOfSpeech": "n.",
        "definition": "A smoke-duct in a chimney."
    },
    {
        "word": "fluent",
        "partOfSpeech": "adj.",
        "definition": "Having a ready or easy flow of words or ideas."
    },
    {
        "word": "fluential",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to streams."
    },
    {
        "word": "flux",
        "partOfSpeech": "n.",
        "definition": "A state of constant movement, change, or renewal."
    },
    {
        "word": "foggy",
        "partOfSpeech": "adj.",
        "definition": "Obscure."
    },
    {
        "word": "foible",
        "partOfSpeech": "n.",
        "definition": "A personal weakness or failing."
    },
    {
        "word": "foist",
        "partOfSpeech": "v.",
        "definition": "To palm off."
    },
    {
        "word": "foliage",
        "partOfSpeech": "n.",
        "definition": "Any growth of leaves."
    },
    {
        "word": "folio",
        "partOfSpeech": "n.",
        "definition": "A sheet of paper folded once, or of a size adapted to folding once."
    },
    {
        "word": "folklore",
        "partOfSpeech": "n.",
        "definition": "The traditions, beliefs, and customs of the common people."
    },
    {
        "word": "fondle",
        "partOfSpeech": "v.",
        "definition": "To handle tenderly and lovingly."
    },
    {
        "word": "foolery",
        "partOfSpeech": "n.",
        "definition": "Folly."
    },
    {
        "word": "foot-note",
        "partOfSpeech": "n.",
        "definition": "A note of explanation or comment at the foot of a page or column."
    },
    {
        "word": "foppery",
        "partOfSpeech": "n.",
        "definition": "Dandyism."
    },
    {
        "word": "foppish",
        "partOfSpeech": "adj.",
        "definition": "Characteristic of one who is unduly devoted to dress and the niceties of manners."
    },
    {
        "word": "forbearance",
        "partOfSpeech": "n.",
        "definition": "Patient endurance or toleration of offenses."
    },
    {
        "word": "forby",
        "partOfSpeech": "adv.",
        "definition": "Besides."
    },
    {
        "word": "forcible",
        "partOfSpeech": "adj.",
        "definition": "Violent."
    },
    {
        "word": "forecourt",
        "partOfSpeech": "n.",
        "definition": "A court opening directly from the street."
    },
    {
        "word": "forejudge",
        "partOfSpeech": "v.",
        "definition": "To judge of before hearing evidence."
    },
    {
        "word": "forepeak",
        "partOfSpeech": "n.",
        "definition": "The extreme forward part of a ship's hold, under the lowest deck."
    },
    {
        "word": "foreshore",
        "partOfSpeech": "n.",
        "definition": "That part of a shore uncovered at low tide."
    },
    {
        "word": "forebode",
        "partOfSpeech": "v.",
        "definition": "To be an omen or warning sign of, especially of evil."
    },
    {
        "word": "forecast",
        "partOfSpeech": "v.",
        "definition": "To predict."
    },
    {
        "word": "forecastle",
        "partOfSpeech": "n.",
        "definition": "That part of the upper deck of a ship forward of the after fore-shrouds."
    },
    {
        "word": "foreclose",
        "partOfSpeech": "v.",
        "definition": "To bar by judicial proceedings the equitable right of a mortgagor to redeem property."
    },
    {
        "word": "forefather",
        "partOfSpeech": "n.",
        "definition": "An ancestor."
    },
    {
        "word": "forego",
        "partOfSpeech": "v.",
        "definition": "To deny oneself the pleasure or profit of."
    },
    {
        "word": "foreground",
        "partOfSpeech": "n.",
        "definition": "That part of a landscape or picture situated or represented as nearest the spectator."
    },
    {
        "word": "forehead",
        "partOfSpeech": "n.",
        "definition": "The upper part of the face, between the eyes and the hair."
    },
    {
        "word": "foreign",
        "partOfSpeech": "adj.",
        "definition": "Belonging to, situated in, or derived from another country."
    },
    {
        "word": "foreigner",
        "partOfSpeech": "n.",
        "definition": "A citizen of a foreign country."
    },
    {
        "word": "foreknowledge",
        "partOfSpeech": "n.",
        "definition": "Prescience."
    },
    {
        "word": "foreman",
        "partOfSpeech": "n.",
        "definition": "The head man."
    },
    {
        "word": "foreordain",
        "partOfSpeech": "v.",
        "definition": "To predetermine."
    },
    {
        "word": "foreordination",
        "partOfSpeech": "n.",
        "definition": "Predestination."
    },
    {
        "word": "forerun",
        "partOfSpeech": "v.",
        "definition": "To go before as introducing or ushering in."
    },
    {
        "word": "foresail",
        "partOfSpeech": "n.",
        "definition": "A square sail."
    },
    {
        "word": "foresee",
        "partOfSpeech": "v.",
        "definition": "To discern beforehand."
    },
    {
        "word": "foresight",
        "partOfSpeech": "n.",
        "definition": "Provision against harm or need."
    },
    {
        "word": "foretell",
        "partOfSpeech": "v.",
        "definition": "To predict."
    },
    {
        "word": "forethought",
        "partOfSpeech": "n.",
        "definition": "Premeditation."
    },
    {
        "word": "forfeit",
        "partOfSpeech": "v.",
        "definition": "To lose possession of through failure to fulfill some obligation."
    },
    {
        "word": "forfend",
        "partOfSpeech": "v.",
        "definition": "To ward off."
    },
    {
        "word": "forgery",
        "partOfSpeech": "n.",
        "definition": "Counterfeiting."
    },
    {
        "word": "forgo",
        "partOfSpeech": "v.",
        "definition": "To deny oneself."
    },
    {
        "word": "formation",
        "partOfSpeech": "n.",
        "definition": "Relative disposition of parts."
    },
    {
        "word": "formidable",
        "partOfSpeech": "adj.",
        "definition": "Difficult to accomplish."
    },
    {
        "word": "formula",
        "partOfSpeech": "n.",
        "definition": "Fixed rule or set form."
    },
    {
        "word": "forswear",
        "partOfSpeech": "v.",
        "definition": "To renounce upon oath."
    },
    {
        "word": "forte",
        "partOfSpeech": "n.",
        "definition": "A strong point."
    },
    {
        "word": "forth",
        "partOfSpeech": "adv.",
        "definition": "Into notice or view."
    },
    {
        "word": "forthright",
        "partOfSpeech": "adv.",
        "definition": "With directness."
    },
    {
        "word": "fortify",
        "partOfSpeech": "v.",
        "definition": "To provide with defensive works."
    },
    {
        "word": "fortitude",
        "partOfSpeech": "n.",
        "definition": "Patient courage."
    },
    {
        "word": "foursome",
        "partOfSpeech": "adj.",
        "definition": "Consisting of four."
    },
    {
        "word": "fracture",
        "partOfSpeech": "n.",
        "definition": "A break."
    },
    {
        "word": "fragile",
        "partOfSpeech": "adj.",
        "definition": "Easily broken."
    },
    {
        "word": "frailty",
        "partOfSpeech": "n.",
        "definition": "Liability to be broken or destroyed."
    },
    {
        "word": "fragile",
        "partOfSpeech": "adj.",
        "definition": "Capable of being broken."
    },
    {
        "word": "frankincense",
        "partOfSpeech": "n.",
        "definition": "A gum or resin which on burning yields aromatic fumes."
    },
    {
        "word": "frantic",
        "partOfSpeech": "adj.",
        "definition": "Frenzied."
    },
    {
        "word": "fraternal",
        "partOfSpeech": "adj.",
        "definition": "Brotherly."
    },
    {
        "word": "fraudulence",
        "partOfSpeech": "n.",
        "definition": "Deceitfulness."
    },
    {
        "word": "fraudulent",
        "partOfSpeech": "adj.",
        "definition": "Counterfeit."
    },
    {
        "word": "fray",
        "partOfSpeech": "v.",
        "definition": "To fret at the edge so as to loosen or break the threads."
    },
    {
        "word": "freemason",
        "partOfSpeech": "n.",
        "definition": "A member of an ancient secret fraternity originally confined to skilled artisans."
    },
    {
        "word": "freethinker",
        "partOfSpeech": "n.",
        "definition": "One who rejects authority or inspiration in religion."
    },
    {
        "word": "free trade",
        "partOfSpeech": "n.",
        "definition": "Commerce unrestricted by tariff or customs."
    },
    {
        "word": "frequency",
        "partOfSpeech": "n.",
        "definition": "The comparative number of any kind of occurrences within a given time or space."
    },
    {
        "word": "fresco",
        "partOfSpeech": "n.",
        "definition": "The art of painting on a surface of plaster, particularly on walls and ceilings."
    },
    {
        "word": "freshness",
        "partOfSpeech": "n.",
        "definition": "The state, quality, or degree of being fresh."
    },
    {
        "word": "fretful",
        "partOfSpeech": "adj.",
        "definition": "Disposed to peevishness."
    },
    {
        "word": "frightful",
        "partOfSpeech": "adj.",
        "definition": "Apt to induce terror or alarm."
    },
    {
        "word": "frigid",
        "partOfSpeech": "adj.",
        "definition": "Lacking warmth."
    },
    {
        "word": "frigidarium",
        "partOfSpeech": "n.",
        "definition": "A room kept at a low temperature for preserving fruits, meat, etc."
    },
    {
        "word": "frivolity",
        "partOfSpeech": "n.",
        "definition": "A trifling act, thought, saying, or practice."
    },
    {
        "word": "frivolous",
        "partOfSpeech": "adj.",
        "definition": "Trivial."
    },
    {
        "word": "frizz",
        "partOfSpeech": "v.",
        "definition": "To give a crinkled, fluffy appearance to."
    },
    {
        "word": "frizzle",
        "partOfSpeech": "v.",
        "definition": "To cause to crinkle or curl, as the hair."
    },
    {
        "word": "frolicsome",
        "partOfSpeech": "adj.",
        "definition": "Prankish."
    },
    {
        "word": "frontier",
        "partOfSpeech": "n.",
        "definition": "The part of a nation's territory that abuts upon another country."
    },
    {
        "word": "frowzy",
        "partOfSpeech": "adj.",
        "definition": "Slovenly in appearance."
    },
    {
        "word": "frugal",
        "partOfSpeech": "adj.",
        "definition": "Economical."
    },
    {
        "word": "fruition",
        "partOfSpeech": "n.",
        "definition": "Fulfillment."
    },
    {
        "word": "fugacious",
        "partOfSpeech": "adj.",
        "definition": "Fleeting."
    },
    {
        "word": "fulcrum",
        "partOfSpeech": "n.",
        "definition": "The support on or against which a lever rests, or the point about which it turns."
    },
    {
        "word": "fulminate",
        "partOfSpeech": "v.",
        "definition": "To cause to explode."
    },
    {
        "word": "fulsome",
        "partOfSpeech": "adj.",
        "definition": "Offensive from excess of praise or commendation."
    },
    {
        "word": "fumigate",
        "partOfSpeech": "v.",
        "definition": "To subject to the action of smoke or fumes, especially for disinfection."
    },
    {
        "word": "functionary",
        "partOfSpeech": "n.",
        "definition": "An official."
    },
    {
        "word": "fundamental",
        "partOfSpeech": "adj.",
        "definition": "Basal."
    },
    {
        "word": "fungible",
        "partOfSpeech": "adj.",
        "definition": "That may be measured, counted, or weighed."
    },
    {
        "word": "fungous",
        "partOfSpeech": "adj.",
        "definition": "Spongy."
    },
    {
        "word": "fungus",
        "partOfSpeech": "n.",
        "definition": "A plant destitute of chlorophyll, as a mushroom."
    },
    {
        "word": "furbish",
        "partOfSpeech": "v.",
        "definition": "To restore brightness or beauty to."
    },
    {
        "word": "furlong",
        "partOfSpeech": "n.",
        "definition": "A measure, one-eighth of a mile."
    },
    {
        "word": "furlough",
        "partOfSpeech": "n.",
        "definition": "A temporary absence of a soldier or sailor by permission of the commanding officer."
    },
    {
        "word": "furrier",
        "partOfSpeech": "n.",
        "definition": "A dealer in or maker of fur goods."
    },
    {
        "word": "further",
        "partOfSpeech": "adj.",
        "definition": "More distant or advanced."
    },
    {
        "word": "furtherance",
        "partOfSpeech": "n.",
        "definition": "Advancement."
    },
    {
        "word": "furtive",
        "partOfSpeech": "adj.",
        "definition": "Stealthy or sly, like the actions of a thief."
    },
    {
        "word": "fuse",
        "partOfSpeech": "v.",
        "definition": "To unite or blend as by melting together."
    },
    {
        "word": "fusible",
        "partOfSpeech": "adj.",
        "definition": "Capable of being melted by heat."
    },
    {
        "word": "futile",
        "partOfSpeech": "adj.",
        "definition": "Of no avail or effect."
    },
    {
        "word": "futurist",
        "partOfSpeech": "n.",
        "definition": "A person of expectant temperament."
    },
    {
        "word": "gauge",
        "partOfSpeech": "n.",
        "definition": "An instrument for measuring."
    },
    {
        "word": "gaiety",
        "partOfSpeech": "n.",
        "definition": "Festivity."
    },
    {
        "word": "gaily",
        "partOfSpeech": "adv.",
        "definition": "Merrily."
    },
    {
        "word": "gait",
        "partOfSpeech": "n.",
        "definition": "Carriage of the body in going."
    },
    {
        "word": "gallant",
        "partOfSpeech": "adj.",
        "definition": "Possessing a brave or chivalrous spirit."
    },
    {
        "word": "galore",
        "partOfSpeech": "adj.",
        "definition": "Abundant."
    },
    {
        "word": "galvanic",
        "partOfSpeech": "adj.",
        "definition": "Pertaining or relating to electricity produced by chemical action."
    },
    {
        "word": "galvanism",
        "partOfSpeech": "n.",
        "definition": "Current electricity, especially that arising from chemical action."
    },
    {
        "word": "galvanize",
        "partOfSpeech": "v.",
        "definition": "To imbue with life or animation."
    },
    {
        "word": "gamble",
        "partOfSpeech": "v.",
        "definition": "To risk money or other possession on an event, chance, or contingency."
    },
    {
        "word": "gambol",
        "partOfSpeech": "n.",
        "definition": "Playful leaping or frisking."
    },
    {
        "word": "gamester",
        "partOfSpeech": "n.",
        "definition": "A gambler."
    },
    {
        "word": "gamut",
        "partOfSpeech": "n.",
        "definition": "The whole range or sequence."
    },
    {
        "word": "garnish",
        "partOfSpeech": "v.",
        "definition": "In cookery, to surround with additions for embellishment."
    },
    {
        "word": "garrison",
        "partOfSpeech": "n.",
        "definition": "The military force stationed in a fort, town, or other place for its defense."
    },
    {
        "word": "garrote",
        "partOfSpeech": "v.",
        "definition": "To execute by strangling."
    },
    {
        "word": "garrulous",
        "partOfSpeech": "adj.",
        "definition": "Given to constant trivial talking."
    },
    {
        "word": "gaseous",
        "partOfSpeech": "adj.",
        "definition": "Light and unsubstantial."
    },
    {
        "word": "gastric",
        "partOfSpeech": "adj.",
        "definition": "Of, pertaining to, or near the stomach."
    },
    {
        "word": "gastritis",
        "partOfSpeech": "n.",
        "definition": "Inflammation of the stomach."
    },
    {
        "word": "gastronomy",
        "partOfSpeech": "n.",
        "definition": "The art of preparing and serving appetizing food."
    },
    {
        "word": "gendarme",
        "partOfSpeech": "n.",
        "definition": "In continental Europe, particularly in France, a uniformed and armed police officer."
    },
    {
        "word": "genealogy",
        "partOfSpeech": "n.",
        "definition": "A list, in the order of succession, of ancestors and their descendants."
    },
    {
        "word": "genealogist",
        "partOfSpeech": "n.",
        "definition": "A tracer of pedigrees."
    },
    {
        "word": "generality",
        "partOfSpeech": "n.",
        "definition": "The principal portion."
    },
    {
        "word": "generalize",
        "partOfSpeech": "v.",
        "definition": "To draw general inferences."
    },
    {
        "word": "generally",
        "partOfSpeech": "adv.",
        "definition": "Ordinarily."
    },
    {
        "word": "generate",
        "partOfSpeech": "v.",
        "definition": "To produce or cause to be."
    },
    {
        "word": "generic",
        "partOfSpeech": "adj.",
        "definition": "Noting a genus or kind; opposed to specific."
    },
    {
        "word": "generosity",
        "partOfSpeech": "n.",
        "definition": "A disposition to give liberally or to bestow favors heartily."
    },
    {
        "word": "genesis",
        "partOfSpeech": "n.",
        "definition": "Creation."
    },
    {
        "word": "geniality",
        "partOfSpeech": "n.",
        "definition": "Warmth and kindliness of disposition."
    },
    {
        "word": "genital",
        "partOfSpeech": "adj.",
        "definition": "Of or pertaining to the animal reproductive organs."
    },
    {
        "word": "genitive",
        "partOfSpeech": "adj.",
        "definition": "Indicating source, origin, possession, or the like."
    },
    {
        "word": "genteel",
        "partOfSpeech": "adj.",
        "definition": "Well-bred or refined."
    },
    {
        "word": "gentile",
        "partOfSpeech": "adj.",
        "definition": "Belonging to a people not Jewish."
    },
    {
        "word": "geology",
        "partOfSpeech": "n.",
        "definition": "The department of natural science that treats of the constitution and structure of the earth."
    },
    {
        "word": "germane",
        "partOfSpeech": "adj.",
        "definition": "Relevant."
    },
    {
        "word": "germinate",
        "partOfSpeech": "v.",
        "definition": "To begin to develop into an embryo or higher form."
    },
    {
        "word": "gestation",
        "partOfSpeech": "n.",
        "definition": "Pregnancy."
    },
    {
        "word": "gesticulate",
        "partOfSpeech": "v.",
        "definition": "To make gestures or motions, as in speaking, or in place of speech."
    },
    {
        "word": "gesture",
        "partOfSpeech": "n.",
        "definition": "A movement or action of the hands or face, expressive of some idea or emotion."
    },
    {
        "word": "ghastly",
        "partOfSpeech": "adj.",
        "definition": "Hideous."
    },
    {
        "word": "gibe",
        "partOfSpeech": "v.",
        "definition": "To utter taunts or reproaches."
    },
    {
        "word": "giddy",
        "partOfSpeech": "adj.",
        "definition": "Affected with a whirling or swimming sensation in the head."
    },
    {
        "word": "gigantic",
        "partOfSpeech": "adj.",
        "definition": "Tremendous."
    },
    {
        "word": "giver",
        "partOfSpeech": "n.",
        "definition": "One who gives, in any sense."
    },
    {
        "word": "glacial",
        "partOfSpeech": "adj.",
        "definition": "Icy, or icily cold."
    },
    {
        "word": "glacier",
        "partOfSpeech": "n.",
        "definition": "A field or stream of ice."
    },
    {
        "word": "gladden",
        "partOfSpeech": "v.",
        "definition": "To make joyous."
    },
    {
        "word": "glazier",
        "partOfSpeech": "n.",
        "definition": "One who cuts and fits panes of glass, as for windows."
    },
    {
        "word": "glimmer",
        "partOfSpeech": "n.",
        "definition": "A faint, wavering, unsteady light."
    },
    {
        "word": "glimpse",
        "partOfSpeech": "n.",
        "definition": "A momentary look."
    },
    {
        "word": "globose",
        "partOfSpeech": "adj.",
        "definition": "Spherical."
    },
    {
        "word": "globular",
        "partOfSpeech": "adj.",
        "definition": "Spherical."
    },
    {
        "word": "glorious",
        "partOfSpeech": "adj.",
        "definition": "Of excellence and splendor."
    },
    {
        "word": "glutinous",
        "partOfSpeech": "adj.",
        "definition": "Sticky."
    },
    {
        "word": "gluttonous",
        "partOfSpeech": "adj.",
        "definition": "Given to excess in eating."
    },
    {
        "word": "gnash",
        "partOfSpeech": "v.",
        "definition": "To grind or strike the teeth together, as from rage."
    },
    {
        "word": "Gordian knot",
        "partOfSpeech": "n.",
        "definition": "Any difficulty the only issue out of which is by bold or unusual manners."
    },
    {
        "word": "gourmand",
        "partOfSpeech": "n.",
        "definition": "A connoisseur in the delicacies of the table."
    },
    {
        "word": "gosling",
        "partOfSpeech": "n.",
        "definition": "A young goose."
    },
    {
        "word": "gossamer",
        "partOfSpeech": "adj.",
        "definition": "Flimsy."
    },
    {
        "word": "gourd",
        "partOfSpeech": "n.",
        "definition": "A melon, pumpkin, squash, or some similar fruit having a hard rind."
    },
    {
        "word": "graceless",
        "partOfSpeech": "adj.",
        "definition": "Ungracious."
    },
    {
        "word": "gradation",
        "partOfSpeech": "n.",
        "definition": "A step, degree, rank, or relative position in an order or series."
    },
    {
        "word": "gradient",
        "partOfSpeech": "adj.",
        "definition": "Moving or advancing by steps."
    },
    {
        "word": "granary",
        "partOfSpeech": "n.",
        "definition": "A storehouse for grain after it is thrashed or husked."
    },
    {
        "word": "grandeur",
        "partOfSpeech": "n.",
        "definition": "The quality of being grand or admirably great."
    },
    {
        "word": "grandiloquent",
        "partOfSpeech": "adj.",
        "definition": "Speaking in or characterized by a pompous or bombastic style."
    },
    {
        "word": "grandiose",
        "partOfSpeech": "adj.",
        "definition": "Having an imposing style or effect."
    },
    {
        "word": "grantee",
        "partOfSpeech": "n.",
        "definition": "The person to whom property is transferred by deed."
    },
    {
        "word": "grantor",
        "partOfSpeech": "n.",
        "definition": "The maker of a deed."
    },
    {
        "word": "granular",
        "partOfSpeech": "adj.",
        "definition": "Composed of small grains or particles."
    },
    {
        "word": "granulate",
        "partOfSpeech": "v.",
        "definition": "To form into grains or small particles."
    },
    {
        "word": "granule",
        "partOfSpeech": "n.",
        "definition": "A small grain or particle."
    },
    {
        "word": "grapple",
        "partOfSpeech": "v.",
        "definition": "To take hold of."
    },
    {
        "word": "gratification",
        "partOfSpeech": "n.",
        "definition": "Satisfaction."
    },
    {
        "word": "gratify",
        "partOfSpeech": "v.",
        "definition": "To please, as by satisfying a physical or mental desire or need."
    },
    {
        "word": "gratuitous",
        "partOfSpeech": "adj.",
        "definition": "Voluntarily."
    },
    {
        "word": "gratuity",
        "partOfSpeech": "n.",
        "definition": "That which is given without demand or claim. Tip."
    },
    {
        "word": "gravity",
        "partOfSpeech": "n.",
        "definition": "Seriousness."
    },
    {
        "word": "gregarious",
        "partOfSpeech": "adj.",
        "definition": "Not habitually solitary or living alone."
    },
    {
        "word": "grenadier",
        "partOfSpeech": "n.",
        "definition": "A member of a regiment composed of men of great stature."
    },
    {
        "word": "grief",
        "partOfSpeech": "n.",
        "definition": "Sorrow."
    },
    {
        "word": "grievance",
        "partOfSpeech": "n.",
        "definition": "That which oppresses, injures, or causes grief and at the same time a sense of wrong."
    },
    {
        "word": "grievous",
        "partOfSpeech": "adj.",
        "definition": "Creating affliction."
    },
    {
        "word": "grimace",
        "partOfSpeech": "n.",
        "definition": "A distortion of the features, occasioned by some feeling of pain, disgust, etc."
    },
    {
        "word": "grindstone",
        "partOfSpeech": "n.",
        "definition": "A flat circular stone, used for sharpening tools."
    },
    {
        "word": "grisly",
        "partOfSpeech": "adj.",
        "definition": "Fear-inspiring."
    },
    {
        "word": "grotesque",
        "partOfSpeech": "adj.",
        "definition": "Incongruously composed or ill-proportioned."
    },
    {
        "word": "grotto",
        "partOfSpeech": "n.",
        "definition": "A small cavern."
    },
    {
        "word": "ground",
        "partOfSpeech": "n.",
        "definition": "A pavement or floor or any supporting surface on which one may walk."
    },
    {
        "word": "guess",
        "partOfSpeech": "n.",
        "definition": "Surmise."
    },
    {
        "word": "guile",
        "partOfSpeech": "n.",
        "definition": "Duplicity."
    },
    {
        "word": "guileless",
        "partOfSpeech": "adj.",
        "definition": "Frank."
    },
    {
        "word": "guinea",
        "partOfSpeech": "n.",
        "definition": "An English monetary unit."
    },
    {
        "word": "guise",
        "partOfSpeech": "n.",
        "definition": "The external appearance as produced by garb or costume."
    },
    {
        "word": "gullible",
        "partOfSpeech": "adj.",
        "definition": "Credulous."
    },
    {
        "word": "gumption",
        "partOfSpeech": "n.",
        "definition": "Common sense."
    },
    {
        "word": "gusto",
        "partOfSpeech": "n.",
        "definition": "Keen enjoyment."
    },
    {
        "word": "guy",
        "partOfSpeech": "n.",
        "definition": "Stay-rope."
    },
    {
        "word": "guzzle",
        "partOfSpeech": "v.",
        "definition": "To swallow greedily or hastily; gulp."
    },
    {
        "word": "gynecocracy",
        "partOfSpeech": "n.",
        "definition": "Female supremacy."
    },
    {
        "word": "gynecology",
        "partOfSpeech": "n.",
        "definition": "The science that treats of the functions and diseases peculiar to women."
    },
    {
        "word": "gyrate",
        "partOfSpeech": "v.",
        "definition": "To revolve."
    },
    {
        "word": "gyroscope",
        "partOfSpeech": "n.",
        "definition": "An instrument for illustrating the laws of rotation."
    },
    {
        "word": "habitable",
        "partOfSpeech": "adj.",
        "definition": "Fit to be dwelt in."
    },
    {
        "word": "habitant",
        "partOfSpeech": "n.",
        "definition": "Dweller."
    },
    {
        "word": "habitual",
        "partOfSpeech": "adj.",
        "definition": "According to usual practice."
    },
    {
        "word": "habitude",
        "partOfSpeech": "n.",
        "definition": "Customary relation or association."
    },
    {
        "word": "hackney",
        "partOfSpeech": "v.",
        "definition": "To make stale or trite by repetition."
    },
    {
        "word": "haggard",
        "partOfSpeech": "adj.",
        "definition": "Worn and gaunt in appearance."
    },
    {
        "word": "halcyon",
        "partOfSpeech": "adj.",
        "definition": "Calm."
    },
    {
        "word": "hale",
        "partOfSpeech": "adj.",
        "definition": "Of sound and vigorous health."
    },
    {
        "word": "handwriting",
        "partOfSpeech": "n.",
        "definition": "Penmanship."
    },
    {
        "word": "hanger-on",
        "partOfSpeech": "n.",
        "definition": "A parasite."
    },
    {
        "word": "happy-go-lucky",
        "partOfSpeech": "adj.",
        "definition": "Improvident."
    },
    {
        "word": "harangue",
        "partOfSpeech": "n.",
        "definition": "A tirade."
    },
    {
        "word": "harass",
        "partOfSpeech": "v.",
        "definition": "To trouble with importunities, cares, or annoyances."
    },
    {
        "word": "harbinger",
        "partOfSpeech": "n.",
        "definition": "One who or that which foreruns and announces the coming of any person or thing."
    },
    {
        "word": "hard-hearted",
        "partOfSpeech": "adj.",
        "definition": "Lacking pity or sympathy."
    },
    {
        "word": "hardihood",
        "partOfSpeech": "n.",
        "definition": "Foolish daring."
    },
    {
        "word": "harmonious",
        "partOfSpeech": "adj.",
        "definition": "Concordant in sound."
    },
    {
        "word": "havoc",
        "partOfSpeech": "n.",
        "definition": "Devastation."
    },
    {
        "word": "hawthorn",
        "partOfSpeech": "n.",
        "definition": "A thorny shrub much used in England for hedges."
    },
    {
        "word": "hazard",
        "partOfSpeech": "n.",
        "definition": "Risk."
    },
    {
        "word": "head first",
        "partOfSpeech": "adv.",
        "definition": "Precipitately, as in diving."
    },
    {
        "word": "head foremost",
        "partOfSpeech": "adv.",
        "definition": "Precipitately, as in diving."
    },
    {
        "word": "heartrending",
        "partOfSpeech": "adj.",
        "definition": "Very depressing."
    },
    {
        "word": "heathenish",
        "partOfSpeech": "adj.",
        "definition": "Irreligious."
    },
    {
        "word": "heedless",
        "partOfSpeech": "adj.",
        "definition": "Thoughtless."
    },
    {
        "word": "heifer",
        "partOfSpeech": "n.",
        "definition": "A young cow."
    },
    {
        "word": "heinous",
        "partOfSpeech": "adj.",
        "definition": "Odiously sinful."
    },
    {
        "word": "hemorrhage",
        "partOfSpeech": "n.",
        "definition": "Discharge of blood from a ruptured or wounded blood-vessel."
    },
    {
        "word": "hemorrhoids",
        "partOfSpeech": "n.",
        "definition": "pl. Tumors composed of enlarged and thickened blood-vessels, at the lower end of the rectum."
    },
    {
        "word": "henchman",
        "partOfSpeech": "n.",
        "definition": "A servile assistant and subordinate."
    },
    {
        "word": "henpeck",
        "partOfSpeech": "v.",
        "definition": "To worry or harass by ill temper and petty annoyances."
    },
    {
        "word": "heptagon",
        "partOfSpeech": "n.",
        "definition": "A figure having seven sides and seven angles."
    },
    {
        "word": "heptarchy",
        "partOfSpeech": "n.",
        "definition": "A group of seven governments."
    },
    {
        "word": "herbaceous",
        "partOfSpeech": "adj.",
        "definition": "Having the character of a herb."
    },
    {
        "word": "herbarium",
        "partOfSpeech": "n.",
        "definition": "A collection of dried plants scientifically arranged for study."
    },
    {
        "word": "herbivorous",
        "partOfSpeech": "adj.",
        "definition": "Feeding on herbs or other vegetable matter, as animals."
    },
    {
        "word": "hereditary",
        "partOfSpeech": "adj.",
        "definition": "Passing naturally from parent to child."
    },
    {
        "word": "heredity",
        "partOfSpeech": "n.",
        "definition": "Transmission of physical or mental qualities, diseases, etc., from parent to offspring."
    },
    {
        "word": "heresy",
        "partOfSpeech": "n.",
        "definition": "An opinion or doctrine subversive of settled beliefs or accepted principles."
    },
    {
        "word": "heretic",
        "partOfSpeech": "n.",
        "definition": "One who holds opinions contrary to the recognized standards or tenets of any philosophy."
    },
    {
        "word": "heritage",
        "partOfSpeech": "n.",
        "definition": "Birthright."
    },
    {
        "word": "hernia",
        "partOfSpeech": "n.",
        "definition": "Protrusion of any internal organ in whole or in part from its normal position."
    },
    {
        "word": "hesitancy",
        "partOfSpeech": "n.",
        "definition": "A pausing to consider."
    },
    {
        "word": "hesitant",
        "partOfSpeech": "adj.",
        "definition": "Vacillating."
    },
    {
        "word": "hesitation",
        "partOfSpeech": "n.",
        "definition": "Vacillation."
    },
    {
        "word": "heterodox",
        "partOfSpeech": "adj.",
        "definition": "At variance with any commonly accepted doctrine or opinion."
    },
    {
        "word": "heterogeneity",
        "partOfSpeech": "n.",
        "definition": "Unlikeness of constituent parts."
    },
    {
        "word": "heterogeneous",
        "partOfSpeech": "adj.",
        "definition": "Consisting of dissimilar elements or ingredients of different kinds."
    },
    {
        "word": "heteromorphic",
        "partOfSpeech": "adj.",
        "definition": "Deviating from the normal form or standard type."
    },
    {
        "word": "hexangular",
        "partOfSpeech": "adj.",
        "definition": "Having six angles."
    },
    {
        "word": "hexapod",
        "partOfSpeech": "adj.",
        "definition": "Having six feet."
    },
    {
        "word": "hexagon",
        "partOfSpeech": "n.",
        "definition": "A figure with six angles."
    },
    {
        "word": "hiatus",
        "partOfSpeech": "n.",
        "definition": "A break or vacancy where something necessary to supply the connection is wanting."
    },
    {
        "word": "hibernal",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to winter."
    },
    {
        "word": "Hibernian",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to Ireland, or its people."
    },
    {
        "word": "hideous",
        "partOfSpeech": "adj.",
        "definition": "Appalling."
    },
    {
        "word": "hilarious",
        "partOfSpeech": "adj.",
        "definition": "Boisterously merry."
    },
    {
        "word": "hillock",
        "partOfSpeech": "n.",
        "definition": "A small hill or mound."
    },
    {
        "word": "hinder",
        "partOfSpeech": "v.",
        "definition": "To obstruct."
    },
    {
        "word": "hindmost",
        "partOfSpeech": "adj.",
        "definition": "Farthest from the front."
    },
    {
        "word": "hindrance",
        "partOfSpeech": "n.",
        "definition": "An obstacle."
    },
    {
        "word": "hirsute",
        "partOfSpeech": "adj.",
        "definition": "Having a hairy covering."
    },
    {
        "word": "hoard",
        "partOfSpeech": "v.",
        "definition": "To gather and store away for the sake of accumulation."
    },
    {
        "word": "hoarse",
        "partOfSpeech": "adj.",
        "definition": "Having the voice harsh or rough, as from a cold or fatigue."
    },
    {
        "word": "homage",
        "partOfSpeech": "n.",
        "definition": "Reverential regard or worship."
    },
    {
        "word": "homogeneity",
        "partOfSpeech": "n.",
        "definition": "Congruity of the members or elements or parts."
    },
    {
        "word": "homogeneous",
        "partOfSpeech": "adj.",
        "definition": "Made up of similar parts or elements."
    },
    {
        "word": "homologous",
        "partOfSpeech": "adj.",
        "definition": "Identical in nature, make-up, or relation."
    },
    {
        "word": "homonym",
        "partOfSpeech": "n.",
        "definition": "A word agreeing in sound with but different in meaning from another."
    },
    {
        "word": "homophone",
        "partOfSpeech": "n.",
        "definition": "A word agreeing in sound with but different in meaning from another."
    },
    {
        "word": "honorarium",
        "partOfSpeech": "n.",
        "definition": "A token fee or payment to a professional man for services."
    },
    {
        "word": "hoodwink",
        "partOfSpeech": "v.",
        "definition": "To deceive."
    },
    {
        "word": "horde",
        "partOfSpeech": "n.",
        "definition": "A gathered multitude of human beings."
    },
    {
        "word": "hosiery",
        "partOfSpeech": "n.",
        "definition": "A stocking."
    },
    {
        "word": "hospitable",
        "partOfSpeech": "adj.",
        "definition": "Disposed to treat strangers or guests with generous kindness."
    },
    {
        "word": "hospitality",
        "partOfSpeech": "n.",
        "definition": "The practice of receiving and entertaining strangers and guests with kindness."
    },
    {
        "word": "hostility",
        "partOfSpeech": "n.",
        "definition": "Enmity."
    },
    {
        "word": "huckster",
        "partOfSpeech": "n.",
        "definition": "One who retails small wares."
    },
    {
        "word": "humane",
        "partOfSpeech": "adj.",
        "definition": "Compassionate."
    },
    {
        "word": "humanitarian",
        "partOfSpeech": "n.",
        "definition": "A philanthropist."
    },
    {
        "word": "humanize",
        "partOfSpeech": "v.",
        "definition": "To make gentle or refined."
    },
    {
        "word": "humbug",
        "partOfSpeech": "n.",
        "definition": "Anything intended or calculated to deceive or mislead."
    },
    {
        "word": "humiliate",
        "partOfSpeech": "v.",
        "definition": "To put to shame."
    },
    {
        "word": "hussar",
        "partOfSpeech": "n.",
        "definition": "A light-horse trooper armed with saber and carbine."
    },
    {
        "word": "hustle",
        "partOfSpeech": "v.",
        "definition": "To move with haste and promptness."
    },
    {
        "word": "hybrid",
        "partOfSpeech": "adj.",
        "definition": "Cross-bred."
    },
    {
        "word": "hydra",
        "partOfSpeech": "n.",
        "definition": "The seven- or nine-headed water-serpent slain by Hercules."
    },
    {
        "word": "hydraulic",
        "partOfSpeech": "adj.",
        "definition": "Involving the moving of water, of the force exerted by water in motion."
    },
    {
        "word": "hydrodynamics",
        "partOfSpeech": "n.",
        "definition": "The branch of mechanics that treats of the dynamics of fluids."
    },
    {
        "word": "hydroelectric",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to electricity developed water or steam."
    },
    {
        "word": "hydromechanics",
        "partOfSpeech": "n.",
        "definition": "The mechanics of fluids."
    },
    {
        "word": "hydrometer",
        "partOfSpeech": "n.",
        "definition": "An instrument for determining the density of solids and liquids by flotation."
    },
    {
        "word": "hydrostatics",
        "partOfSpeech": "n.",
        "definition": "The branch of science that treats of the pressure and equilibrium of fluids."
    },
    {
        "word": "hydrous",
        "partOfSpeech": "adj.",
        "definition": "Watery."
    },
    {
        "word": "hygiene",
        "partOfSpeech": "n.",
        "definition": "The branch of medical science that relates to improving health."
    },
    {
        "word": "hypercritical",
        "partOfSpeech": "adj.",
        "definition": "Faultfinding."
    },
    {
        "word": "hypnosis",
        "partOfSpeech": "n.",
        "definition": "An artificial trance-sleep."
    },
    {
        "word": "hypnotic",
        "partOfSpeech": "adj.",
        "definition": "Tending to produce sleep."
    },
    {
        "word": "hypnotism",
        "partOfSpeech": "n.",
        "definition": "An artificially induced somnambulistic state in which the mind readily acts on suggestion."
    },
    {
        "word": "hypnotize",
        "partOfSpeech": "v.",
        "definition": "To produce a somnambulistic state in which the mind readily acts on suggestions."
    },
    {
        "word": "hypocrisy",
        "partOfSpeech": "n.",
        "definition": "Extreme insincerity."
    },
    {
        "word": "hypocrite",
        "partOfSpeech": "n.",
        "definition": "One who makes false professions of his views or beliefs."
    },
    {
        "word": "hypodermic",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the area under the skin."
    },
    {
        "word": "hypotenuse",
        "partOfSpeech": "n.",
        "definition": "The side of a right-angled triangle opposite the right angle."
    },
    {
        "word": "hypothesis",
        "partOfSpeech": "n.",
        "definition": "A proposition taken for granted as a premise from which to reach a conclusion."
    },
    {
        "word": "hysteria",
        "partOfSpeech": "n.",
        "definition": "A nervous affection occurring typically in paroxysms of l aughing and crying."
    },
    {
        "word": "ichthyic",
        "partOfSpeech": "adj.",
        "definition": "Fish-like."
    },
    {
        "word": "ichthyology",
        "partOfSpeech": "n.",
        "definition": "The branch of zoology that treats of fishes."
    },
    {
        "word": "ichthyosaurs",
        "partOfSpeech": "n.",
        "definition": "A fossil reptile."
    },
    {
        "word": "icily",
        "partOfSpeech": "adv.",
        "definition": "Frigidly."
    },
    {
        "word": "iciness",
        "partOfSpeech": "n.",
        "definition": "The state of being icy."
    },
    {
        "word": "icon",
        "partOfSpeech": "n.",
        "definition": "An image or likeness."
    },
    {
        "word": "iconoclast",
        "partOfSpeech": "n.",
        "definition": "An image-breaker."
    },
    {
        "word": "idealize",
        "partOfSpeech": "v.",
        "definition": "To make to conform to some mental or imaginary standard."
    },
    {
        "word": "idiom",
        "partOfSpeech": "n.",
        "definition": "A use of words peculiar to a particular language."
    },
    {
        "word": "idiosyncrasy",
        "partOfSpeech": "n.",
        "definition": "A mental quality or habit peculiar to an individual."
    },
    {
        "word": "idolize",
        "partOfSpeech": "v.",
        "definition": "To regard with inordinate love or admiration."
    },
    {
        "word": "ignoble",
        "partOfSpeech": "adj.",
        "definition": "Low in character or purpose."
    },
    {
        "word": "ignominious",
        "partOfSpeech": "adj.",
        "definition": "Shameful."
    },
    {
        "word": "Iliad",
        "partOfSpeech": "n.",
        "definition": "A Greek epic poem describing scenes from the siege of Troy."
    },
    {
        "word": "illegal",
        "partOfSpeech": "adj.",
        "definition": "Not according to law."
    },
    {
        "word": "illegible",
        "partOfSpeech": "adj.",
        "definition": "Undecipherable."
    },
    {
        "word": "illegitimate",
        "partOfSpeech": "adj.",
        "definition": "Unlawfully begotten."
    },
    {
        "word": "illiberal",
        "partOfSpeech": "adj.",
        "definition": "Stingy."
    },
    {
        "word": "illicit",
        "partOfSpeech": "adj.",
        "definition": "Unlawful."
    },
    {
        "word": "illimitable",
        "partOfSpeech": "adj.",
        "definition": "Boundless."
    },
    {
        "word": "illiterate",
        "partOfSpeech": "adj.",
        "definition": "Having little or no book-learning."
    },
    {
        "word": "ill-natured",
        "partOfSpeech": "adj.",
        "definition": "Surly."
    },
    {
        "word": "illogical",
        "partOfSpeech": "adj.",
        "definition": "Contrary to the rules of sound thought."
    },
    {
        "word": "illuminant",
        "partOfSpeech": "n.",
        "definition": "That which may be used to produce light."
    },
    {
        "word": "illuminate",
        "partOfSpeech": "v.",
        "definition": "To supply with light."
    },
    {
        "word": "illumine",
        "partOfSpeech": "v.",
        "definition": "To make bright or clear."
    },
    {
        "word": "illusion",
        "partOfSpeech": "n.",
        "definition": "An unreal image presented to the senses."
    },
    {
        "word": "illusive",
        "partOfSpeech": "adj.",
        "definition": "Deceptive."
    },
    {
        "word": "illusory",
        "partOfSpeech": "adj.",
        "definition": "Deceiving or tending to deceive, as by false appearance."
    },
    {
        "word": "imaginable",
        "partOfSpeech": "adj.",
        "definition": "That can be imagined or conceived in the mind."
    },
    {
        "word": "imaginary",
        "partOfSpeech": "adj.",
        "definition": "Fancied."
    },
    {
        "word": "imbibe",
        "partOfSpeech": "v.",
        "definition": "To drink or take in."
    },
    {
        "word": "imbroglio",
        "partOfSpeech": "n.",
        "definition": "A misunderstanding attended by ill feeling, perplexity, or strife."
    },
    {
        "word": "imbrue",
        "partOfSpeech": "v.",
        "definition": "To wet or moisten."
    },
    {
        "word": "imitation",
        "partOfSpeech": "n.",
        "definition": "That which is made as a likeness or copy."
    },
    {
        "word": "imitator",
        "partOfSpeech": "n.",
        "definition": "One who makes in imitation."
    },
    {
        "word": "immaculate",
        "partOfSpeech": "adj.",
        "definition": "Without spot or blemish."
    },
    {
        "word": "immaterial",
        "partOfSpeech": "adj.",
        "definition": "Of no essential consequence."
    },
    {
        "word": "immature",
        "partOfSpeech": "adj.",
        "definition": "Not full-grown."
    },
    {
        "word": "immeasurable",
        "partOfSpeech": "adj.",
        "definition": "Indefinitely extensive."
    },
    {
        "word": "immense",
        "partOfSpeech": "adj.",
        "definition": "Very great in degree, extent, size, or quantity."
    },
    {
        "word": "immerse",
        "partOfSpeech": "v.",
        "definition": "To plunge or dip entirely under water or other fluid."
    },
    {
        "word": "immersion",
        "partOfSpeech": "n.",
        "definition": "The act of plunging or dipping entirely under water or another fluid."
    },
    {
        "word": "immigrant",
        "partOfSpeech": "n.",
        "definition": "A foreigner who enters a country to settle there."
    },
    {
        "word": "immigrate",
        "partOfSpeech": "v.",
        "definition": "To come into a country or region from a former habitat."
    },
    {
        "word": "imminence",
        "partOfSpeech": "n.",
        "definition": "Impending evil or danger."
    },
    {
        "word": "imminent",
        "partOfSpeech": "adj.",
        "definition": "Dangerous and close at hand."
    },
    {
        "word": "immiscible",
        "partOfSpeech": "adj.",
        "definition": "Separating, as oil and water."
    },
    {
        "word": "immoral",
        "partOfSpeech": "adj.",
        "definition": "Habitually engaged in licentious or lewd practices."
    },
    {
        "word": "immortalize",
        "partOfSpeech": "v.",
        "definition": "To cause to last or to be known or remembered throughout a great or indefinite length of time."
    },
    {
        "word": "immovable",
        "partOfSpeech": "adj.",
        "definition": "Steadfast."
    },
    {
        "word": "immune",
        "partOfSpeech": "adj.",
        "definition": "Exempt, as from disease."
    },
    {
        "word": "immutable",
        "partOfSpeech": "adj.",
        "definition": "Unchangeable."
    },
    {
        "word": "impair",
        "partOfSpeech": "v.",
        "definition": "To cause to become less or worse."
    },
    {
        "word": "impalpable",
        "partOfSpeech": "adj.",
        "definition": "Imperceptible to the touch."
    },
    {
        "word": "impartial",
        "partOfSpeech": "adj.",
        "definition": "Unbiased."
    },
    {
        "word": "impassable",
        "partOfSpeech": "adj.",
        "definition": "That can not be passed through or over."
    },
    {
        "word": "impassible",
        "partOfSpeech": "adj.",
        "definition": "Not moved or affected by feeling."
    },
    {
        "word": "impassive",
        "partOfSpeech": "adj.",
        "definition": "Unmoved by or not exhibiting feeling."
    },
    {
        "word": "impatience",
        "partOfSpeech": "n.",
        "definition": "Unwillingness to brook delays or wait the natural course of things."
    },
    {
        "word": "impeccable",
        "partOfSpeech": "adj.",
        "definition": "Blameless."
    },
    {
        "word": "impecunious",
        "partOfSpeech": "adj.",
        "definition": "Having no money."
    },
    {
        "word": "impede",
        "partOfSpeech": "v.",
        "definition": "To be an obstacle or to place obstacles in the way of."
    },
    {
        "word": "impel",
        "partOfSpeech": "v.",
        "definition": "To drive or urge forward."
    },
    {
        "word": "impend",
        "partOfSpeech": "v.",
        "definition": "To be imminent."
    },
    {
        "word": "imperative",
        "partOfSpeech": "adj.",
        "definition": "Obligatory."
    },
    {
        "word": "imperceptible",
        "partOfSpeech": "adj.",
        "definition": "Indiscernible."
    },
    {
        "word": "imperfectible",
        "partOfSpeech": "adj.",
        "definition": "That can not be perfected."
    },
    {
        "word": "imperil",
        "partOfSpeech": "v.",
        "definition": "To endanger."
    },
    {
        "word": "imperious",
        "partOfSpeech": "adj.",
        "definition": "Insisting on obedience."
    },
    {
        "word": "impermissible",
        "partOfSpeech": "adj.",
        "definition": "Not permissible."
    },
    {
        "word": "impersonal",
        "partOfSpeech": "adj.",
        "definition": "Not relating to a particular person or thing."
    },
    {
        "word": "impersonate",
        "partOfSpeech": "v.",
        "definition": "To appear or act in the character of."
    },
    {
        "word": "impersuadable",
        "partOfSpeech": "adj.",
        "definition": "Unyielding."
    },
    {
        "word": "impertinence",
        "partOfSpeech": "n.",
        "definition": "Rudeness."
    },
    {
        "word": "imperturbable",
        "partOfSpeech": "adj.",
        "definition": "Calm."
    },
    {
        "word": "impervious",
        "partOfSpeech": "adj.",
        "definition": "Impenetrable."
    },
    {
        "word": "impetuosity",
        "partOfSpeech": "n.",
        "definition": "Rashness."
    },
    {
        "word": "impetuous",
        "partOfSpeech": "adj.",
        "definition": "Impulsive."
    },
    {
        "word": "impetus",
        "partOfSpeech": "n.",
        "definition": "Any impulse or incentive."
    },
    {
        "word": "impiety",
        "partOfSpeech": "n.",
        "definition": "Irreverence toward God."
    },
    {
        "word": "impious",
        "partOfSpeech": "adj.",
        "definition": "Characterized by irreverence or irreligion."
    },
    {
        "word": "implausible",
        "partOfSpeech": "adj.",
        "definition": "Not plausible."
    },
    {
        "word": "impliable",
        "partOfSpeech": "adj.",
        "definition": "Capable of being inferred."
    },
    {
        "word": "implicate",
        "partOfSpeech": "v.",
        "definition": "To show or prove to be involved in or concerned"
    },
    {
        "word": "implicit",
        "partOfSpeech": "adj.",
        "definition": "Implied."
    },
    {
        "word": "imply",
        "partOfSpeech": "v.",
        "definition": "To signify."
    },
    {
        "word": "impolitic",
        "partOfSpeech": "adj.",
        "definition": "Inexpedient."
    },
    {
        "word": "importation",
        "partOfSpeech": "n.",
        "definition": "The act or practice of bringing from one country into another."
    },
    {
        "word": "importunate",
        "partOfSpeech": "adj.",
        "definition": "Urgent in character, request, or demand."
    },
    {
        "word": "importune",
        "partOfSpeech": "v.",
        "definition": "To harass with persistent demands or entreaties."
    },
    {
        "word": "impotent",
        "partOfSpeech": "adj.",
        "definition": "Destitute of or lacking in power, physical, moral, or intellectual."
    },
    {
        "word": "impoverish",
        "partOfSpeech": "v.",
        "definition": "To make indigent or poor."
    },
    {
        "word": "impracticable",
        "partOfSpeech": "adj.",
        "definition": "Not feasible."
    },
    {
        "word": "impregnable",
        "partOfSpeech": "adj.",
        "definition": "That can not be taken by assault."
    },
    {
        "word": "impregnate",
        "partOfSpeech": "v.",
        "definition": "To make pregnant."
    },
    {
        "word": "impromptu",
        "partOfSpeech": "n.",
        "definition": "Anything done or said on the impulse of the moment."
    },
    {
        "word": "improper",
        "partOfSpeech": "adj.",
        "definition": "Not appropriate, suitable, or becoming."
    },
    {
        "word": "impropriety",
        "partOfSpeech": "n.",
        "definition": "The state or quality of being unfit, unseemly, or inappropriate."
    },
    {
        "word": "improvident",
        "partOfSpeech": "adj.",
        "definition": "Lacking foresight or thrift."
    },
    {
        "word": "improvise",
        "partOfSpeech": "v.",
        "definition": "To do anything extemporaneously or offhand."
    },
    {
        "word": "imprudent",
        "partOfSpeech": "adj.",
        "definition": "Heedless."
    },
    {
        "word": "impudence",
        "partOfSpeech": "n.",
        "definition": "Insolent disrespect."
    },
    {
        "word": "impugn",
        "partOfSpeech": "v.",
        "definition": "To assail with arguments, insinuations, or accusations."
    },
    {
        "word": "impulsion",
        "partOfSpeech": "n.",
        "definition": "Impetus."
    },
    {
        "word": "impulsive",
        "partOfSpeech": "adj.",
        "definition": "Unpremeditated."
    },
    {
        "word": "impunity",
        "partOfSpeech": "n.",
        "definition": "Freedom from punishment."
    },
    {
        "word": "impure",
        "partOfSpeech": "adj.",
        "definition": "Tainted."
    },
    {
        "word": "impute",
        "partOfSpeech": "v.",
        "definition": "To attribute."
    },
    {
        "word": "inaccessible",
        "partOfSpeech": "adj.",
        "definition": "Difficult of approach."
    },
    {
        "word": "inaccurate",
        "partOfSpeech": "adj.",
        "definition": "Not exactly according to the facts."
    },
    {
        "word": "inactive",
        "partOfSpeech": "adj.",
        "definition": "Inert."
    },
    {
        "word": "inadequate",
        "partOfSpeech": "adj.",
        "definition": "Insufficient."
    },
    {
        "word": "inadmissible",
        "partOfSpeech": "adj.",
        "definition": "Not to be approved, considered, or allowed, as testimony."
    },
    {
        "word": "inadvertent",
        "partOfSpeech": "adj.",
        "definition": "Accidental."
    },
    {
        "word": "inadvisable",
        "partOfSpeech": "adj.",
        "definition": "Unadvisable."
    },
    {
        "word": "inane",
        "partOfSpeech": "adj.",
        "definition": "Silly."
    },
    {
        "word": "inanimate",
        "partOfSpeech": "adj.",
        "definition": "Destitute of animal life."
    },
    {
        "word": "inapprehensible",
        "partOfSpeech": "adj.",
        "definition": "Not to be understood."
    },
    {
        "word": "inapt",
        "partOfSpeech": "adj.",
        "definition": "Awkward or slow."
    },
    {
        "word": "inarticulate",
        "partOfSpeech": "adj.",
        "definition": "Speechless."
    },
    {
        "word": "inaudible",
        "partOfSpeech": "adj.",
        "definition": "That can not be heard."
    },
    {
        "word": "inborn",
        "partOfSpeech": "adj.",
        "definition": "Implanted by nature."
    },
    {
        "word": "inbred",
        "partOfSpeech": "adj.",
        "definition": "Innate."
    },
    {
        "word": "incandescence",
        "partOfSpeech": "n.",
        "definition": "The state of being white or glowing with heat."
    },
    {
        "word": "incandescent",
        "partOfSpeech": "adj.",
        "definition": "White or glowing with heat."
    },
    {
        "word": "incapacitate",
        "partOfSpeech": "v.",
        "definition": "To deprive of power, capacity, competency, or qualification."
    },
    {
        "word": "incapacity",
        "partOfSpeech": "n.",
        "definition": "Want of power to apprehend, understand, and manage."
    },
    {
        "word": "incarcerate",
        "partOfSpeech": "v.",
        "definition": "To imprison."
    },
    {
        "word": "incendiary",
        "partOfSpeech": "n.",
        "definition": "Chemical or person who starts a fire-literally or figuratively."
    },
    {
        "word": "incentive",
        "partOfSpeech": "n.",
        "definition": "That which moves the mind or inflames the passions."
    },
    {
        "word": "inception",
        "partOfSpeech": "n.",
        "definition": "The beginning."
    },
    {
        "word": "inceptive",
        "partOfSpeech": "adj.",
        "definition": "Beginning."
    },
    {
        "word": "incessant",
        "partOfSpeech": "adj.",
        "definition": "Unceasing."
    },
    {
        "word": "inchmeal",
        "partOfSpeech": "adv.",
        "definition": "Piecemeal."
    },
    {
        "word": "inchoate",
        "partOfSpeech": "adj.",
        "definition": "Incipient."
    },
    {
        "word": "inchoative",
        "partOfSpeech": "n.",
        "definition": "That which begins, or expresses beginning."
    },
    {
        "word": "incidence",
        "partOfSpeech": "n.",
        "definition": "Casual occurrence."
    },
    {
        "word": "incident",
        "partOfSpeech": "n.",
        "definition": "A happening in general, especially one of little importance."
    },
    {
        "word": "incidentally",
        "partOfSpeech": "adv.",
        "definition": "Without intention."
    },
    {
        "word": "incinerate",
        "partOfSpeech": "v.",
        "definition": "To reduce to ashes."
    },
    {
        "word": "incipience",
        "partOfSpeech": "n.",
        "definition": "Beginning."
    },
    {
        "word": "incipient",
        "partOfSpeech": "adj.",
        "definition": "Initial."
    },
    {
        "word": "incisor",
        "partOfSpeech": "n.",
        "definition": "A front or cutting tooth."
    },
    {
        "word": "incite",
        "partOfSpeech": "v.",
        "definition": "To rouse to a particular action."
    },
    {
        "word": "incitement",
        "partOfSpeech": "n.",
        "definition": "That which moves to action, or serves as an incentive or stimulus."
    },
    {
        "word": "incoercible",
        "partOfSpeech": "adj.",
        "definition": "Incapable of being forced, constrained, or compelled."
    },
    {
        "word": "incoherence",
        "partOfSpeech": "n.",
        "definition": "Want of connection, or agreement, as of parts or ideas in thought, speech, etc."
    },
    {
        "word": "incoherent",
        "partOfSpeech": "adj.",
        "definition": "Not logically coordinated, as to parts, elements, or details."
    },
    {
        "word": "incombustible",
        "partOfSpeech": "adj.",
        "definition": "That can not be burned."
    },
    {
        "word": "incomparable",
        "partOfSpeech": "adj.",
        "definition": "Matchless."
    },
    {
        "word": "incompatible",
        "partOfSpeech": "adj.",
        "definition": "Discordant."
    },
    {
        "word": "incompetence",
        "partOfSpeech": "n.",
        "definition": "General lack of capacity or fitness."
    },
    {
        "word": "incompetent",
        "partOfSpeech": "adj.",
        "definition": "Not having the abilities desired or necessary for any purpose."
    },
    {
        "word": "incomplete",
        "partOfSpeech": "adj.",
        "definition": "Lacking some element, part, or adjunct necessary or required."
    },
    {
        "word": "incomprehensible",
        "partOfSpeech": "adj.",
        "definition": "Not understandable."
    },
    {
        "word": "incompressible",
        "partOfSpeech": "adj.",
        "definition": "Resisting all attempts to reduce volume by pressure."
    },
    {
        "word": "inconceivable",
        "partOfSpeech": "adj.",
        "definition": "Incomprehensible."
    },
    {
        "word": "incongruous",
        "partOfSpeech": "adj.",
        "definition": "Unsuitable for the time, place, or occasion."
    },
    {
        "word": "inconsequential",
        "partOfSpeech": "adj.",
        "definition": "Valueless."
    },
    {
        "word": "inconsiderable",
        "partOfSpeech": "adj.",
        "definition": "Small in quantity or importance."
    },
    {
        "word": "inconsistent",
        "partOfSpeech": "adj.",
        "definition": "Contradictory."
    },
    {
        "word": "inconstant",
        "partOfSpeech": "adj.",
        "definition": "Changeable."
    },
    {
        "word": "incontrovertible",
        "partOfSpeech": "adj.",
        "definition": "Indisputable."
    },
    {
        "word": "inconvenient",
        "partOfSpeech": "adj.",
        "definition": "Interfering with comfort or progress."
    },
    {
        "word": "indefensible",
        "partOfSpeech": "adj.",
        "definition": "Untenable."
    },
    {
        "word": "indefinitely",
        "partOfSpeech": "adv.",
        "definition": "In a vague or uncertain way."
    },
    {
        "word": "indelible",
        "partOfSpeech": "adj.",
        "definition": "That can not be blotted out, effaced, destroyed, or removed."
    },
    {
        "word": "indescribable",
        "partOfSpeech": "adj.",
        "definition": "That can not be described."
    },
    {
        "word": "indestructible",
        "partOfSpeech": "adj.",
        "definition": "That can not be destroyed."
    },
    {
        "word": "indicant",
        "partOfSpeech": "adj.",
        "definition": "That which points out."
    },
    {
        "word": "indicator",
        "partOfSpeech": "n.",
        "definition": "One who or that which points out."
    },
    {
        "word": "indict",
        "partOfSpeech": "v.",
        "definition": "To find and declare chargeable with crime."
    },
    {
        "word": "indigence",
        "partOfSpeech": "n.",
        "definition": "Poverty."
    },
    {
        "word": "indigenous",
        "partOfSpeech": "adj.",
        "definition": "Native."
    },
    {
        "word": "indigent",
        "partOfSpeech": "adj.",
        "definition": "Poor."
    },
    {
        "word": "indigestible",
        "partOfSpeech": "adj.",
        "definition": "Not digestible, or difficult to digest."
    },
    {
        "word": "indigestion",
        "partOfSpeech": "n.",
        "definition": "Difficulty or failure in the alimentary canal in changing food into absorptive nutriment."
    },
    {
        "word": "indignant",
        "partOfSpeech": "adj.",
        "definition": "Having such anger and scorn as is aroused by meanness or wickedness."
    },
    {
        "word": "indignity",
        "partOfSpeech": "n.",
        "definition": "Unmerited contemptuous conduct or treatment."
    },
    {
        "word": "indiscernible",
        "partOfSpeech": "adj.",
        "definition": "Not perceptible."
    },
    {
        "word": "indiscreet",
        "partOfSpeech": "adj.",
        "definition": "Lacking wise judgment."
    },
    {
        "word": "indiscriminate",
        "partOfSpeech": "adj.",
        "definition": "Promiscuous."
    },
    {
        "word": "indispensable",
        "partOfSpeech": "adj.",
        "definition": "Necessary or requisite for the purpose."
    },
    {
        "word": "indistinct",
        "partOfSpeech": "adj.",
        "definition": "Vague."
    },
    {
        "word": "indivertible",
        "partOfSpeech": "adj.",
        "definition": "That can not be turned aside."
    },
    {
        "word": "indivisible",
        "partOfSpeech": "adj.",
        "definition": "Not separable into parts."
    },
    {
        "word": "indolence",
        "partOfSpeech": "n.",
        "definition": "Laziness."
    },
    {
        "word": "indolent",
        "partOfSpeech": "adj.",
        "definition": "Habitually inactive or idle."
    },
    {
        "word": "indomitable",
        "partOfSpeech": "adj.",
        "definition": "Unconquerable."
    },
    {
        "word": "induct",
        "partOfSpeech": "v.",
        "definition": "To bring in."
    },
    {
        "word": "indulgence",
        "partOfSpeech": "n.",
        "definition": "The yielding to inclination, passion, desire, or propensity in oneself or another."
    },
    {
        "word": "indulgent",
        "partOfSpeech": "adj.",
        "definition": "Yielding to the desires or humor of oneself or those under one's care."
    },
    {
        "word": "inebriate",
        "partOfSpeech": "v.",
        "definition": "To intoxicate."
    },
    {
        "word": "inedible",
        "partOfSpeech": "adj.",
        "definition": "Not good for food."
    },
    {
        "word": "ineffable",
        "partOfSpeech": "adj.",
        "definition": "Unutterable."
    },
    {
        "word": "inefficient",
        "partOfSpeech": "adj.",
        "definition": "Not accomplishing an intended purpose."
    },
    {
        "word": "inefficiency",
        "partOfSpeech": "n.",
        "definition": "That which does not accomplish an intended purpose."
    },
    {
        "word": "ineligible",
        "partOfSpeech": "adj.",
        "definition": "Not suitable to be selected or chosen."
    },
    {
        "word": "inept",
        "partOfSpeech": "adj.",
        "definition": "Not fit or suitable."
    },
    {
        "word": "inert",
        "partOfSpeech": "adj.",
        "definition": "Inanimate."
    },
    {
        "word": "inestimable",
        "partOfSpeech": "adj.",
        "definition": "Above price."
    },
    {
        "word": "inevitable",
        "partOfSpeech": "adj.",
        "definition": "Unavoidable."
    },
    {
        "word": "inexcusable",
        "partOfSpeech": "adj.",
        "definition": "Not to be justified."
    },
    {
        "word": "inexhaustible",
        "partOfSpeech": "adj.",
        "definition": "So large or furnishing so great a supply as not to be emptied, wasted, or spent."
    },
    {
        "word": "inexorable",
        "partOfSpeech": "adj.",
        "definition": "Unrelenting."
    },
    {
        "word": "inexpedient",
        "partOfSpeech": "adj.",
        "definition": "Unadvisable."
    },
    {
        "word": "inexpensive",
        "partOfSpeech": "adj.",
        "definition": "Low-priced."
    },
    {
        "word": "inexperience",
        "partOfSpeech": "n.",
        "definition": "Lack of or deficiency in experience."
    },
    {
        "word": "inexplicable",
        "partOfSpeech": "adj.",
        "definition": "Such as can not be made plain."
    },
    {
        "word": "inexpressible",
        "partOfSpeech": "adj.",
        "definition": "Unutterable."
    },
    {
        "word": "inextensible",
        "partOfSpeech": "adj.",
        "definition": "Of unchangeable length or area."
    },
    {
        "word": "infallible",
        "partOfSpeech": "adj.",
        "definition": "Exempt from error of judgment, as in opinion or statement."
    },
    {
        "word": "infamous",
        "partOfSpeech": "adj.",
        "definition": "Publicly branded or notorious, as for vice, or crime."
    },
    {
        "word": "infamy",
        "partOfSpeech": "n.",
        "definition": "Total loss or destitution of honor or reputation."
    },
    {
        "word": "inference",
        "partOfSpeech": "n.",
        "definition": "The derivation of a judgment from any given material of knowledge on the ground of law."
    },
    {
        "word": "infernal",
        "partOfSpeech": "adj.",
        "definition": "Akin to or befitting hell or its occupants."
    },
    {
        "word": "infest",
        "partOfSpeech": "v.",
        "definition": "To be present in such numbers as to be a source of annoyance, trouble, or danger."
    },
    {
        "word": "infidel",
        "partOfSpeech": "n.",
        "definition": "One who denies the existence of God."
    },
    {
        "word": "infidelity",
        "partOfSpeech": "n.",
        "definition": "Disloyalty."
    },
    {
        "word": "infinite",
        "partOfSpeech": "adj.",
        "definition": "Measureless."
    },
    {
        "word": "infinity",
        "partOfSpeech": "n.",
        "definition": "Boundless or immeasurable extension or duration."
    },
    {
        "word": "infirm",
        "partOfSpeech": "adj.",
        "definition": "Lacking in bodily or mental strength."
    },
    {
        "word": "infirmary",
        "partOfSpeech": "n.",
        "definition": "A place for the reception or treatment of the sick."
    },
    {
        "word": "infirmity",
        "partOfSpeech": "n.",
        "definition": "A physical, mental, or moral weakness or flaw."
    },
    {
        "word": "inflammable",
        "partOfSpeech": "adj.",
        "definition": "Easily set on fire or excited."
    },
    {
        "word": "inflammation",
        "partOfSpeech": "n.",
        "definition": "A morbid process in some part of the body characterized by heat, swelling, and pain."
    },
    {
        "word": "inflexible",
        "partOfSpeech": "adj.",
        "definition": "That can not be altered or varied."
    },
    {
        "word": "influence",
        "partOfSpeech": "n.",
        "definition": "Ability to sway the will of another."
    },
    {
        "word": "influential",
        "partOfSpeech": "adj.",
        "definition": "Having the power to sway the will of another."
    },
    {
        "word": "influx",
        "partOfSpeech": "n.",
        "definition": "Infusion."
    },
    {
        "word": "infrequence",
        "partOfSpeech": "n.",
        "definition": "Rareness."
    },
    {
        "word": "infrequent",
        "partOfSpeech": "adj.",
        "definition": "Uncommon."
    },
    {
        "word": "infringe",
        "partOfSpeech": "v.",
        "definition": "To trespass upon."
    },
    {
        "word": "infuse",
        "partOfSpeech": "v.",
        "definition": "To instill, introduce, or inculcate, as principles or qualities."
    },
    {
        "word": "infusion",
        "partOfSpeech": "n.",
        "definition": "The act of imbuing, or pouring in."
    },
    {
        "word": "ingenious",
        "partOfSpeech": "adj.",
        "definition": "Evincing skill, originality, or cleverness, as in contrivance or arrangement."
    },
    {
        "word": "ingenuity",
        "partOfSpeech": "n.",
        "definition": "Cleverness in contriving, combining, or originating."
    },
    {
        "word": "ingenuous",
        "partOfSpeech": "adj.",
        "definition": "Candid, frank, or open in character or quality."
    },
    {
        "word": "inglorious",
        "partOfSpeech": "adj.",
        "definition": "Shameful."
    },
    {
        "word": "ingraft",
        "partOfSpeech": "v.",
        "definition": "To set or implant deeply and firmly."
    },
    {
        "word": "ingratiate",
        "partOfSpeech": "v.",
        "definition": "To win confidence or good graces for oneself."
    },
    {
        "word": "ingratitude",
        "partOfSpeech": "n.",
        "definition": "Insensibility to kindness."
    },
    {
        "word": "ingredient",
        "partOfSpeech": "n.",
        "definition": "Component."
    },
    {
        "word": "inherence",
        "partOfSpeech": "n.",
        "definition": "The state of being permanently existing in something."
    },
    {
        "word": "inherent",
        "partOfSpeech": "adj.",
        "definition": "Intrinsic."
    },
    {
        "word": "inhibit",
        "partOfSpeech": "v.",
        "definition": "To hold back or in."
    },
    {
        "word": "inhospitable",
        "partOfSpeech": "adj.",
        "definition": "Not disposed to entertain strangers gratuitously."
    },
    {
        "word": "inhuman",
        "partOfSpeech": "adj.",
        "definition": "Savage."
    },
    {
        "word": "inhume",
        "partOfSpeech": "v.",
        "definition": "To place in the earth, as a dead body."
    },
    {
        "word": "inimical",
        "partOfSpeech": "adj.",
        "definition": "Adverse."
    },
    {
        "word": "iniquity",
        "partOfSpeech": "n.",
        "definition": "Gross wrong or injustice."
    },
    {
        "word": "initiate",
        "partOfSpeech": "v.",
        "definition": "To perform the first act or rite."
    },
    {
        "word": "inject",
        "partOfSpeech": "v.",
        "definition": "To introduce, as a fluid, by injection."
    },
    {
        "word": "injunction",
        "partOfSpeech": "n.",
        "definition": "Mandate."
    },
    {
        "word": "inkling",
        "partOfSpeech": "n.",
        "definition": "A hint."
    },
    {
        "word": "inland",
        "partOfSpeech": "adj.",
        "definition": "Remote from the sea."
    },
    {
        "word": "inlet",
        "partOfSpeech": "n.",
        "definition": "A small body of water leading into a larger."
    },
    {
        "word": "inmost",
        "partOfSpeech": "adj.",
        "definition": "Deepest within."
    },
    {
        "word": "innocuous",
        "partOfSpeech": "adj.",
        "definition": "Harmless."
    },
    {
        "word": "innovate",
        "partOfSpeech": "v.",
        "definition": "To introduce or strive to introduce new things."
    },
    {
        "word": "innuendo",
        "partOfSpeech": "n.",
        "definition": "Insinuation."
    },
    {
        "word": "innumerable",
        "partOfSpeech": "adj.",
        "definition": "Countless."
    },
    {
        "word": "inoffensive",
        "partOfSpeech": "adj.",
        "definition": "Causing nothing displeasing or disturbing."
    },
    {
        "word": "inopportune",
        "partOfSpeech": "adj.",
        "definition": "Unsuitable or inconvenient, especially as to time."
    },
    {
        "word": "inquire",
        "partOfSpeech": "v.",
        "definition": "To ask information about."
    },
    {
        "word": "inquisition",
        "partOfSpeech": "n.",
        "definition": "A court or tribunal for examination and punishment of heretics."
    },
    {
        "word": "inquisitive",
        "partOfSpeech": "adj.",
        "definition": "Given to questioning, especially out of curiosity."
    },
    {
        "word": "inquisitor",
        "partOfSpeech": "n.",
        "definition": "One who makes an investigation."
    },
    {
        "word": "inroad",
        "partOfSpeech": "n.",
        "definition": "Forcible encroachment or trespass."
    },
    {
        "word": "insatiable",
        "partOfSpeech": "adj.",
        "definition": "That desires or craves immoderately or unappeasably."
    },
    {
        "word": "inscribe",
        "partOfSpeech": "v.",
        "definition": "To enter in a book, or on a list, roll, or document, by writing."
    },
    {
        "word": "inscrutable",
        "partOfSpeech": "adj.",
        "definition": "Impenetrably mysterious or profound."
    },
    {
        "word": "insecure",
        "partOfSpeech": "adj.",
        "definition": "Not assured of safety."
    },
    {
        "word": "insensible",
        "partOfSpeech": "adj.",
        "definition": "Imperceptible."
    },
    {
        "word": "insentient",
        "partOfSpeech": "adj.",
        "definition": "Lacking the power of feeling or perceiving."
    },
    {
        "word": "inseparable",
        "partOfSpeech": "adj.",
        "definition": "That can not be separated."
    },
    {
        "word": "insidious",
        "partOfSpeech": "adj.",
        "definition": "Working ill by slow and stealthy means."
    },
    {
        "word": "insight",
        "partOfSpeech": "n.",
        "definition": "Intellectual discernment."
    },
    {
        "word": "insignificance",
        "partOfSpeech": "n.",
        "definition": "Lack of import or of importance."
    },
    {
        "word": "insignificant",
        "partOfSpeech": "adj.",
        "definition": "Without importance, force, or influence."
    },
    {
        "word": "insinuate",
        "partOfSpeech": "v.",
        "definition": "To imply."
    },
    {
        "word": "insipid",
        "partOfSpeech": "adj.",
        "definition": "Tasteless."
    },
    {
        "word": "insistence",
        "partOfSpeech": "n.",
        "definition": "Urgency."
    },
    {
        "word": "insistent",
        "partOfSpeech": "adj.",
        "definition": "Urgent."
    },
    {
        "word": "insolence",
        "partOfSpeech": "n.",
        "definition": "Pride or haughtiness exhibited in contemptuous and overbearing treatment o f others."
    },
    {
        "word": "insolent",
        "partOfSpeech": "adj.",
        "definition": "Impudent."
    },
    {
        "word": "insomnia",
        "partOfSpeech": "n.",
        "definition": "Sleeplessness."
    },
    {
        "word": "inspector",
        "partOfSpeech": "n.",
        "definition": "An official appointed to examine or oversee any matter of public interest or importance."
    },
    {
        "word": "instance",
        "partOfSpeech": "n.",
        "definition": "A single occurrence or happening of a given kind."
    },
    {
        "word": "instant",
        "partOfSpeech": "n.",
        "definition": "A very brief portion of time."
    },
    {
        "word": "instantaneous",
        "partOfSpeech": "adj.",
        "definition": "Done without perceptible lapse of time."
    },
    {
        "word": "instigate",
        "partOfSpeech": "v.",
        "definition": "To provoke."
    },
    {
        "word": "instigator",
        "partOfSpeech": "n.",
        "definition": "One who incites to evil."
    },
    {
        "word": "instill",
        "partOfSpeech": "v.",
        "definition": "To infuse."
    },
    {
        "word": "instructive",
        "partOfSpeech": "adj.",
        "definition": "Conveying knowledge."
    },
    {
        "word": "insufficiency",
        "partOfSpeech": "n.",
        "definition": "Inadequacy."
    },
    {
        "word": "insufficient",
        "partOfSpeech": "adj.",
        "definition": "Inadequate for some need, purpose, or use."
    },
    {
        "word": "insular",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to an island."
    },
    {
        "word": "insulate",
        "partOfSpeech": "v.",
        "definition": "To place in a detached state or situation."
    },
    {
        "word": "insuperable",
        "partOfSpeech": "adj.",
        "definition": "Invincible."
    },
    {
        "word": "insuppressible",
        "partOfSpeech": "adj.",
        "definition": "Incapable of being concealed."
    },
    {
        "word": "insurgence",
        "partOfSpeech": "n.",
        "definition": "Uprising."
    },
    {
        "word": "insurgent",
        "partOfSpeech": "n.",
        "definition": "One who takes part in forcible opposition to the constituted authorities of a place."
    },
    {
        "word": "insurrection",
        "partOfSpeech": "n.",
        "definition": "The state of being in active resistance to authority."
    },
    {
        "word": "intangible",
        "partOfSpeech": "adj.",
        "definition": "Not perceptible to the touch."
    },
    {
        "word": "integrity",
        "partOfSpeech": "n.",
        "definition": "Uprightness of character and soundness of moral principle."
    },
    {
        "word": "intellect",
        "partOfSpeech": "n.",
        "definition": "The faculty of perception or thought."
    },
    {
        "word": "intellectual",
        "partOfSpeech": "adj.",
        "definition": "Characterized by intelligence."
    },
    {
        "word": "intelligence",
        "partOfSpeech": "n.",
        "definition": "Capacity to know or understand."
    },
    {
        "word": "intelligible",
        "partOfSpeech": "adj.",
        "definition": "Comprehensible."
    },
    {
        "word": "intemperance",
        "partOfSpeech": "n.",
        "definition": "Immoderate action or indulgence, as of the appetites."
    },
    {
        "word": "intension",
        "partOfSpeech": "n.",
        "definition": "The act of stringing or stretching, or state of being strained."
    },
    {
        "word": "intensive",
        "partOfSpeech": "adj.",
        "definition": "Adding emphasis or force."
    },
    {
        "word": "intention",
        "partOfSpeech": "n.",
        "definition": "That upon which the mind is set."
    },
    {
        "word": "interact",
        "partOfSpeech": "v.",
        "definition": "To act reciprocally."
    },
    {
        "word": "intercede",
        "partOfSpeech": "v.",
        "definition": "To mediate between persons."
    },
    {
        "word": "intercept",
        "partOfSpeech": "v.",
        "definition": "To interrupt the course of."
    },
    {
        "word": "intercession",
        "partOfSpeech": "n.",
        "definition": "Entreaty in behalf of others."
    },
    {
        "word": "intercessor",
        "partOfSpeech": "n.",
        "definition": "A mediator."
    },
    {
        "word": "interdict",
        "partOfSpeech": "n.",
        "definition": "Authoritative act of prohibition."
    },
    {
        "word": "interim",
        "partOfSpeech": "n.",
        "definition": "Time between acts or periods."
    },
    {
        "word": "interlocutor",
        "partOfSpeech": "n.",
        "definition": "One who takes part in a conversation or oral discussion."
    },
    {
        "word": "interlude",
        "partOfSpeech": "n.",
        "definition": "An action or event considered as coming between others of greater length."
    },
    {
        "word": "intermediate",
        "partOfSpeech": "adj.",
        "definition": "Being in a middle place or degree or between extremes."
    },
    {
        "word": "interminable",
        "partOfSpeech": "adj.",
        "definition": "Having no limit or end."
    },
    {
        "word": "intermission",
        "partOfSpeech": "n.",
        "definition": "A recess."
    },
    {
        "word": "intermit",
        "partOfSpeech": "v.",
        "definition": "To cause to cease temporarily."
    },
    {
        "word": "intermittent",
        "partOfSpeech": "adj.",
        "definition": "A temporary discontinuance."
    },
    {
        "word": "interpolation",
        "partOfSpeech": "n.",
        "definition": "Verbal interference."
    },
    {
        "word": "interpose",
        "partOfSpeech": "v.",
        "definition": "To come between other things or persons."
    },
    {
        "word": "interposition",
        "partOfSpeech": "n.",
        "definition": "A coming between."
    },
    {
        "word": "interpreter",
        "partOfSpeech": "n.",
        "definition": "A person who makes intelligible the speech of a foreigner by oral translation."
    },
    {
        "word": "interrogate",
        "partOfSpeech": "v.",
        "definition": "To examine formally by questioning."
    },
    {
        "word": "interrogative",
        "partOfSpeech": "adj.",
        "definition": "Having the nature or form of a question."
    },
    {
        "word": "interrogatory",
        "partOfSpeech": "n.",
        "definition": "A question or inquiry."
    },
    {
        "word": "interrupt",
        "partOfSpeech": "v.",
        "definition": "To stop while in progress."
    },
    {
        "word": "intersect",
        "partOfSpeech": "v.",
        "definition": "To cut through or into so as to divide."
    },
    {
        "word": "intervale",
        "partOfSpeech": "n.",
        "definition": "A low tract of land between hills, especially along a river."
    },
    {
        "word": "intervene",
        "partOfSpeech": "v.",
        "definition": "To interfere for some end."
    },
    {
        "word": "intestacy",
        "partOfSpeech": "n.",
        "definition": "The condition resulting from one's dying not having made a valid will."
    },
    {
        "word": "intestate",
        "partOfSpeech": "adj.",
        "definition": "Not having made a valid will."
    },
    {
        "word": "intestine",
        "partOfSpeech": "n.",
        "definition": "That part of the digestive tube below or behind the stomach, extending to the anus."
    },
    {
        "word": "intimacy",
        "partOfSpeech": "n.",
        "definition": "Close or confidential friendship."
    },
    {
        "word": "intimidate",
        "partOfSpeech": "v.",
        "definition": "To cause to become frightened."
    },
    {
        "word": "intolerable",
        "partOfSpeech": "adj.",
        "definition": "Insufferable."
    },
    {
        "word": "intolerance",
        "partOfSpeech": "n.",
        "definition": "Inability or unwillingness to bear or endure."
    },
    {
        "word": "intolerant",
        "partOfSpeech": "adj.",
        "definition": "Bigoted."
    },
    {
        "word": "intoxicant",
        "partOfSpeech": "n.",
        "definition": "Anything that unduly exhilarates or excites."
    },
    {
        "word": "intoxicate",
        "partOfSpeech": "v.",
        "definition": "To make drunk."
    },
    {
        "word": "intracellular",
        "partOfSpeech": "adj.",
        "definition": "Occurring or situated within a cell."
    },
    {
        "word": "intramural",
        "partOfSpeech": "adj.",
        "definition": "Situated within the walls of a city."
    },
    {
        "word": "intrepid",
        "partOfSpeech": "adj.",
        "definition": "Fearless and bold."
    },
    {
        "word": "intricacy",
        "partOfSpeech": "n.",
        "definition": "Perplexity."
    },
    {
        "word": "intricate",
        "partOfSpeech": "adj.",
        "definition": "Difficult to follow or understand."
    },
    {
        "word": "intrigue",
        "partOfSpeech": "n.",
        "definition": "A plot or scheme, usually complicated and intended to accomplish something by secret ways."
    },
    {
        "word": "intrinsic",
        "partOfSpeech": "adj.",
        "definition": "Inherent."
    },
    {
        "word": "introductory",
        "partOfSpeech": "adj.",
        "definition": "Preliminary."
    },
    {
        "word": "introgression",
        "partOfSpeech": "n.",
        "definition": "Entrance."
    },
    {
        "word": "intromit",
        "partOfSpeech": "v.",
        "definition": "To insert."
    },
    {
        "word": "introspect",
        "partOfSpeech": "v.",
        "definition": "To look into."
    },
    {
        "word": "introspection",
        "partOfSpeech": "n.",
        "definition": "The act of observing and analyzing one's own thoughts and feelings."
    },
    {
        "word": "introversion",
        "partOfSpeech": "n.",
        "definition": "The act of turning or directing inward, physically or mentally."
    },
    {
        "word": "introvert",
        "partOfSpeech": "v.",
        "definition": "To turn within."
    },
    {
        "word": "intrude",
        "partOfSpeech": "v.",
        "definition": "To come in without leave or license."
    },
    {
        "word": "intrusion",
        "partOfSpeech": "n.",
        "definition": "The act of entering without warrant or invitation; encroachment."
    },
    {
        "word": "intuition",
        "partOfSpeech": "n.",
        "definition": "Instinctive knowledge or feeling."
    },
    {
        "word": "inundate",
        "partOfSpeech": "v.",
        "definition": "To fill with an overflowing abundance."
    },
    {
        "word": "inundation",
        "partOfSpeech": "n.",
        "definition": "Flood."
    },
    {
        "word": "inure",
        "partOfSpeech": "v.",
        "definition": "To harden or toughen by use, exercise, or exposure."
    },
    {
        "word": "invalid",
        "partOfSpeech": "adj.",
        "definition": "Having no force, weight, or cogency."
    },
    {
        "word": "invalid",
        "partOfSpeech": "n.",
        "definition": "One who is disabled by illness or injury."
    },
    {
        "word": "invalidate",
        "partOfSpeech": "v.",
        "definition": "To render of no force or effect."
    },
    {
        "word": "invaluable",
        "partOfSpeech": "adj.",
        "definition": "Exceedingly precious."
    },
    {
        "word": "invariable",
        "partOfSpeech": "adj.",
        "definition": "Unchangeable."
    },
    {
        "word": "invasion",
        "partOfSpeech": "n.",
        "definition": "Encroachment, as by an act of intrusion or trespass."
    },
    {
        "word": "invective",
        "partOfSpeech": "n.",
        "definition": "An utterance intended to cast censure, or reproach."
    },
    {
        "word": "inveigh",
        "partOfSpeech": "v.",
        "definition": "To utter vehement censure or invective."
    },
    {
        "word": "inventive",
        "partOfSpeech": "adj.",
        "definition": "Quick at contrivance."
    },
    {
        "word": "inverse",
        "partOfSpeech": "adj.",
        "definition": "Contrary in tendency or direction."
    },
    {
        "word": "inversion",
        "partOfSpeech": "n.",
        "definition": "Change of order so that the first shall become last and the last first."
    },
    {
        "word": "invert",
        "partOfSpeech": "v.",
        "definition": "To turn inside out, upside down, or in opposite direction."
    },
    {
        "word": "investigator",
        "partOfSpeech": "n.",
        "definition": "One who investigates."
    },
    {
        "word": "investor",
        "partOfSpeech": "n.",
        "definition": "One who invests money."
    },
    {
        "word": "inveterate",
        "partOfSpeech": "adj.",
        "definition": "Habitual."
    },
    {
        "word": "invidious",
        "partOfSpeech": "adj.",
        "definition": "Showing or feeling envy."
    },
    {
        "word": "invigorate",
        "partOfSpeech": "v.",
        "definition": "To animate."
    },
    {
        "word": "invincible",
        "partOfSpeech": "adj.",
        "definition": "Not to be conquered, subdued, or overcome."
    },
    {
        "word": "inviolable",
        "partOfSpeech": "adj.",
        "definition": "Incapable of being injured or disturbed."
    },
    {
        "word": "invoke",
        "partOfSpeech": "v.",
        "definition": "To call on for assistance or protection."
    },
    {
        "word": "involuntary",
        "partOfSpeech": "adj.",
        "definition": "Unwilling."
    },
    {
        "word": "involution",
        "partOfSpeech": "n.",
        "definition": "Complication."
    },
    {
        "word": "involve",
        "partOfSpeech": "v.",
        "definition": "To draw into entanglement, literally or figuratively."
    },
    {
        "word": "invulnerable",
        "partOfSpeech": "adj.",
        "definition": "That can not be wounded or hurt."
    },
    {
        "word": "inwardly",
        "partOfSpeech": "adv.",
        "definition": "With no outward manifestation."
    },
    {
        "word": "iota",
        "partOfSpeech": "n.",
        "definition": "A small or insignificant mark or part."
    },
    {
        "word": "irascible",
        "partOfSpeech": "adj.",
        "definition": "Prone to anger."
    },
    {
        "word": "irate",
        "partOfSpeech": "adj.",
        "definition": "Moved to anger."
    },
    {
        "word": "ire",
        "partOfSpeech": "n.",
        "definition": "Wrath."
    },
    {
        "word": "iridescence",
        "partOfSpeech": "n.",
        "definition": "A many-colored appearance."
    },
    {
        "word": "iridescent",
        "partOfSpeech": "adj.",
        "definition": "Exhibiting changing rainbow-colors due to the interference of the light."
    },
    {
        "word": "irk",
        "partOfSpeech": "v.",
        "definition": "To afflict with pain, vexation, or fatigue."
    },
    {
        "word": "irksome",
        "partOfSpeech": "adj.",
        "definition": "Wearisome."
    },
    {
        "word": "irony",
        "partOfSpeech": "n.",
        "definition": "Censure or ridicule under cover of praise or compliment."
    },
    {
        "word": "irradiance",
        "partOfSpeech": "n.",
        "definition": "Luster."
    },
    {
        "word": "irradiate",
        "partOfSpeech": "v.",
        "definition": "To render clear and intelligible."
    },
    {
        "word": "irrational",
        "partOfSpeech": "adj.",
        "definition": "Not possessed of reasoning powers or understanding."
    },
    {
        "word": "irreducible",
        "partOfSpeech": "adj.",
        "definition": "That can not be lessened."
    },
    {
        "word": "irrefragable",
        "partOfSpeech": "adj.",
        "definition": "That can not be refuted or disproved."
    },
    {
        "word": "irrefrangible",
        "partOfSpeech": "adj.",
        "definition": "That can not be broken or violated."
    },
    {
        "word": "irrelevant",
        "partOfSpeech": "adj.",
        "definition": "Inapplicable."
    },
    {
        "word": "irreligious",
        "partOfSpeech": "adj.",
        "definition": "Indifferent or opposed to religion."
    },
    {
        "word": "irreparable",
        "partOfSpeech": "adj.",
        "definition": "That can not be rectified or made amends for."
    },
    {
        "word": "irrepressible",
        "partOfSpeech": "adj.",
        "definition": "That can not be restrained or kept down."
    },
    {
        "word": "irresistible",
        "partOfSpeech": "adj.",
        "definition": "That can not be successfully withstood or opposed."
    },
    {
        "word": "irresponsible",
        "partOfSpeech": "adj.",
        "definition": "Careless of or unable to meet responsibilities."
    },
    {
        "word": "irreverence",
        "partOfSpeech": "n.",
        "definition": "The quality showing or expressing a deficiency of veneration, especially for sacred things."
    },
    {
        "word": "irreverent",
        "partOfSpeech": "adj.",
        "definition": "Showing or expressing a deficiency of veneration, especially for sacred things."
    },
    {
        "word": "irreverential",
        "partOfSpeech": "adj.",
        "definition": "Showing or expressing a deficiency of veneration, especially for sacred things."
    },
    {
        "word": "irreversible",
        "partOfSpeech": "adj.",
        "definition": "Irrevocable."
    },
    {
        "word": "irrigant",
        "partOfSpeech": "adj.",
        "definition": "Serving to water lands by artificial means."
    },
    {
        "word": "irrigate",
        "partOfSpeech": "v.",
        "definition": "To water, as land, by ditches or other artificial means."
    },
    {
        "word": "irritable",
        "partOfSpeech": "adj.",
        "definition": "Showing impatience or ill temper on little provocation."
    },
    {
        "word": "irritancy",
        "partOfSpeech": "n.",
        "definition": "The quality of producing vexation."
    },
    {
        "word": "irritant",
        "partOfSpeech": "n.",
        "definition": "A mechanical, chemical, or pathological agent of inflammation, pain, or tension."
    },
    {
        "word": "irritate",
        "partOfSpeech": "v.",
        "definition": "To excite ill temper or impatience in."
    },
    {
        "word": "irruption",
        "partOfSpeech": "n.",
        "definition": "Sudden invasion."
    },
    {
        "word": "isle",
        "partOfSpeech": "n.",
        "definition": "An island."
    },
    {
        "word": "islet",
        "partOfSpeech": "n.",
        "definition": "A little island."
    },
    {
        "word": "isobar",
        "partOfSpeech": "n.",
        "definition": "A line joining points at which the barometric pressure is the same at a specified moment."
    },
    {
        "word": "isochronous",
        "partOfSpeech": "adj.",
        "definition": "Relating to or denoting equal intervals of time."
    },
    {
        "word": "isolate",
        "partOfSpeech": "v.",
        "definition": "To separate from others of its kind."
    },
    {
        "word": "isothermal",
        "partOfSpeech": "adj.",
        "definition": "Having or marking equality of temperature."
    },
    {
        "word": "itinerant",
        "partOfSpeech": "adj.",
        "definition": "Wandering."
    },
    {
        "word": "itinerary",
        "partOfSpeech": "n.",
        "definition": "A detailed account or diary of a journey."
    },
    {
        "word": "itinerate",
        "partOfSpeech": "v.",
        "definition": "To wander from place to place."
    },
    {
        "word": "jargon",
        "partOfSpeech": "n.",
        "definition": "Confused, unintelligible speech or highly technical speech."
    },
    {
        "word": "jaundice",
        "partOfSpeech": "n.",
        "definition": "A morbid condition, due to obstructed excretion of bile or characterized by yellowing of the skin."
    },
    {
        "word": "jeopardize",
        "partOfSpeech": "v.",
        "definition": "To imperil."
    },
    {
        "word": "Jingo",
        "partOfSpeech": "n.",
        "definition": "One of a party in Great Britain in favor of spirited and demonstrative foreign policy."
    },
    {
        "word": "jocose",
        "partOfSpeech": "adj.",
        "definition": "Done or made in jest."
    },
    {
        "word": "jocular",
        "partOfSpeech": "adj.",
        "definition": "Inclined to joke."
    },
    {
        "word": "joggle",
        "partOfSpeech": "n.",
        "definition": "A sudden irregular shake or a push causing such a shake."
    },
    {
        "word": "journalize",
        "partOfSpeech": "v.",
        "definition": "To keep a diary."
    },
    {
        "word": "jovial",
        "partOfSpeech": "adj.",
        "definition": "Merry."
    },
    {
        "word": "jubilation",
        "partOfSpeech": "n.",
        "definition": "Exultation."
    },
    {
        "word": "judgment",
        "partOfSpeech": "n.",
        "definition": "The faculty by the exercise of which a deliberate conclusion is reached."
    },
    {
        "word": "judicature",
        "partOfSpeech": "n.",
        "definition": "Distribution and administration of justice by trial and judgment."
    },
    {
        "word": "judicial",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the administration of justice."
    },
    {
        "word": "judiciary",
        "partOfSpeech": "n.",
        "definition": "That department of government which administers the law relating to civil and criminal justice."
    },
    {
        "word": "judicious",
        "partOfSpeech": "adj.",
        "definition": "Prudent."
    },
    {
        "word": "juggle",
        "partOfSpeech": "v.",
        "definition": "To play tricks of sleight of hand."
    },
    {
        "word": "jugglery",
        "partOfSpeech": "n.",
        "definition": "The art or practice of sleight of hand."
    },
    {
        "word": "jugular",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the throat."
    },
    {
        "word": "juicy",
        "partOfSpeech": "adj.",
        "definition": "Succulent."
    },
    {
        "word": "junction",
        "partOfSpeech": "n.",
        "definition": "The condition of being joined."
    },
    {
        "word": "juncture",
        "partOfSpeech": "n.",
        "definition": "An articulation, joint, or seam."
    },
    {
        "word": "junta",
        "partOfSpeech": "n.",
        "definition": "A council or assembly that deliberates in secret upon the affairs of government."
    },
    {
        "word": "juridical",
        "partOfSpeech": "adj.",
        "definition": "Assumed by law to exist."
    },
    {
        "word": "jurisdiction",
        "partOfSpeech": "n.",
        "definition": "Lawful power or right to exercise official authority."
    },
    {
        "word": "jurisprudence",
        "partOfSpeech": "n.",
        "definition": "The science of rights in accordance with positive law."
    },
    {
        "word": "juror",
        "partOfSpeech": "n.",
        "definition": "One who serves on a jury or is sworn in for jury duty in a court of justice."
    },
    {
        "word": "joust",
        "partOfSpeech": "v.",
        "definition": "To engage in a tilt with lances on horseback."
    },
    {
        "word": "justification",
        "partOfSpeech": "n.",
        "definition": "Vindication."
    },
    {
        "word": "juvenile",
        "partOfSpeech": "adj.",
        "definition": "Characteristic of youth."
    },
    {
        "word": "juxtapose",
        "partOfSpeech": "v.",
        "definition": "To place close together."
    },
    {
        "word": "keepsake",
        "partOfSpeech": "n.",
        "definition": "Anything kept or given to be kept for the sake of the giver."
    },
    {
        "word": "kerchief",
        "partOfSpeech": "n.",
        "definition": "A square of linen, silk, or other material, used as a covering for the head or neck."
    },
    {
        "word": "kernel",
        "partOfSpeech": "n.",
        "definition": "A grain or seed."
    },
    {
        "word": "kiln",
        "partOfSpeech": "n.",
        "definition": "An oven or furnace for baking, burning, or drying industrial products."
    },
    {
        "word": "kiloliter",
        "partOfSpeech": "n.",
        "definition": "One thousand liters."
    },
    {
        "word": "kilometer",
        "partOfSpeech": "n.",
        "definition": "A length of 1,000 meters."
    },
    {
        "word": "kilowatt",
        "partOfSpeech": "n.",
        "definition": "One thousand watts."
    },
    {
        "word": "kimono",
        "partOfSpeech": "n.",
        "definition": "A loose robe, fastening with a sash, the principal outer garment in Japan."
    },
    {
        "word": "kind-hearted",
        "partOfSpeech": "adj.",
        "definition": "Having a kind and sympathetic nature."
    },
    {
        "word": "kingling",
        "partOfSpeech": "n.",
        "definition": "A petty king."
    },
    {
        "word": "kingship",
        "partOfSpeech": "n.",
        "definition": "Royal state."
    },
    {
        "word": "kinsfolk",
        "partOfSpeech": "n.",
        "definition": "pl. Relatives."
    },
    {
        "word": "knavery",
        "partOfSpeech": "n.",
        "definition": "Deceitfulness in dealing."
    },
    {
        "word": "knead",
        "partOfSpeech": "v.",
        "definition": "To mix and work into a homogeneous mass, especially with the hands."
    },
    {
        "word": "knickknack",
        "partOfSpeech": "n.",
        "definition": "A small article, more for ornament that use."
    },
    {
        "word": "knight errant",
        "partOfSpeech": "n.",
        "definition": "One of the wandering knights who in the middle ages went forth in search of adventure."
    },
    {
        "word": "knighthood",
        "partOfSpeech": "n.",
        "definition": "Chivalry."
    },
    {
        "word": "laborious",
        "partOfSpeech": "adj.",
        "definition": "Toilsome."
    },
    {
        "word": "labyrinth",
        "partOfSpeech": "n.",
        "definition": "A maze."
    },
    {
        "word": "lacerate",
        "partOfSpeech": "v.",
        "definition": "To tear rudely or raggedly."
    },
    {
        "word": "lackadaisical",
        "partOfSpeech": "adj.",
        "definition": "Listless."
    },
    {
        "word": "lactation",
        "partOfSpeech": "n.",
        "definition": "The secretion of milk."
    },
    {
        "word": "lacteal",
        "partOfSpeech": "adj.",
        "definition": "Milky."
    },
    {
        "word": "lactic",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to milk."
    },
    {
        "word": "laddie",
        "partOfSpeech": "n.",
        "definition": "A lad."
    },
    {
        "word": "ladle",
        "partOfSpeech": "n.",
        "definition": "A cup-shaped vessel with a long handle, intended for dipping up and pouring liquids."
    },
    {
        "word": "laggard",
        "partOfSpeech": "adj.",
        "definition": "Falling behind."
    },
    {
        "word": "landholder",
        "partOfSpeech": "n.",
        "definition": "Landowner."
    },
    {
        "word": "landlord",
        "partOfSpeech": "n.",
        "definition": "A man who owns and lets a tenement or tenements. landmark n . A familiar object in the landscape serving as a guide to an area otherwise easily lost track of."
    },
    {
        "word": "landscape",
        "partOfSpeech": "n.",
        "definition": "A rural view, especially one of picturesque effect, as seen from a distance or an elevation."
    },
    {
        "word": "languid",
        "partOfSpeech": "adj.",
        "definition": "Relaxed."
    },
    {
        "word": "languor",
        "partOfSpeech": "n.",
        "definition": "Lassitude of body or depression."
    },
    {
        "word": "lapse",
        "partOfSpeech": "n.",
        "definition": "A slight deviation from what is right, proper, or just."
    },
    {
        "word": "lascivious",
        "partOfSpeech": "adj.",
        "definition": "Lustful."
    },
    {
        "word": "lassie",
        "partOfSpeech": "n.",
        "definition": "A little lass."
    },
    {
        "word": "latent",
        "partOfSpeech": "adj.",
        "definition": "Dormant."
    },
    {
        "word": "latency",
        "partOfSpeech": "n.",
        "definition": "The state of being dormant."
    },
    {
        "word": "later",
        "partOfSpeech": "adv.",
        "definition": "At a subsequent time."
    },
    {
        "word": "lateral",
        "partOfSpeech": "adj.",
        "definition": "Directed toward the side."
    },
    {
        "word": "latish",
        "partOfSpeech": "adj.",
        "definition": "Rather late."
    },
    {
        "word": "lattice",
        "partOfSpeech": "n.",
        "definition": "Openwork of metal or wood, formed by crossing or interlacing strips or bars."
    },
    {
        "word": "laud",
        "partOfSpeech": "v.",
        "definition": "To praise in words or song."
    },
    {
        "word": "laudable",
        "partOfSpeech": "adj.",
        "definition": "Praiseworthy."
    },
    {
        "word": "laudation",
        "partOfSpeech": "n.",
        "definition": "High praise."
    },
    {
        "word": "laudatory",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to, expressing, or containing praise."
    },
    {
        "word": "laundress",
        "partOfSpeech": "n.",
        "definition": "Washerwoman."
    },
    {
        "word": "laureate",
        "partOfSpeech": "adj.",
        "definition": "Crowned with laurel, as a mark of distinction."
    },
    {
        "word": "lave",
        "partOfSpeech": "v.",
        "definition": "To wash or bathe."
    },
    {
        "word": "lawgiver",
        "partOfSpeech": "n.",
        "definition": "A legislator."
    },
    {
        "word": "lawmaker",
        "partOfSpeech": "n.",
        "definition": "A legislator."
    },
    {
        "word": "lax",
        "partOfSpeech": "adj.",
        "definition": "Not stringent or energetic."
    },
    {
        "word": "laxative",
        "partOfSpeech": "adj.",
        "definition": "Having power to open or loosen the bowels."
    },
    {
        "word": "lea",
        "partOfSpeech": "n.",
        "definition": "A field."
    },
    {
        "word": "leaflet",
        "partOfSpeech": "n.",
        "definition": "A little leaf or a booklet."
    },
    {
        "word": "leaven",
        "partOfSpeech": "v.",
        "definition": "To make light by fermentation, as dough."
    },
    {
        "word": "leeward",
        "partOfSpeech": "n.",
        "definition": "That side or direction toward which the wind blows."
    },
    {
        "word": "left-handed",
        "partOfSpeech": "adj.",
        "definition": "Using the left hand or arm more dexterously than the right."
    },
    {
        "word": "legacy",
        "partOfSpeech": "n.",
        "definition": "A bequest."
    },
    {
        "word": "legalize",
        "partOfSpeech": "v.",
        "definition": "To give the authority of law to."
    },
    {
        "word": "legging",
        "partOfSpeech": "n.",
        "definition": "A covering for the leg."
    },
    {
        "word": "legible",
        "partOfSpeech": "adj.",
        "definition": "That may be read with ease."
    },
    {
        "word": "legionary",
        "partOfSpeech": "n.",
        "definition": "A member of an ancient Roman legion or of the modern French Legion of Honor."
    },
    {
        "word": "legislate",
        "partOfSpeech": "v.",
        "definition": "To make or enact a law or laws."
    },
    {
        "word": "legislative",
        "partOfSpeech": "adj.",
        "definition": "That makes or enacts laws."
    },
    {
        "word": "legislator",
        "partOfSpeech": "n.",
        "definition": "A lawgiver."
    },
    {
        "word": "legitimacy",
        "partOfSpeech": "n.",
        "definition": "Accordance with law."
    },
    {
        "word": "legitimate",
        "partOfSpeech": "adj.",
        "definition": "Having the sanction of law or established custom."
    },
    {
        "word": "leisure",
        "partOfSpeech": "n.",
        "definition": "Spare time."
    },
    {
        "word": "leniency",
        "partOfSpeech": "n.",
        "definition": "Forbearance."
    },
    {
        "word": "lenient",
        "partOfSpeech": "adj.",
        "definition": "Not harsh."
    },
    {
        "word": "leonine",
        "partOfSpeech": "adj.",
        "definition": "Like a lion."
    },
    {
        "word": "lethargy",
        "partOfSpeech": "n.",
        "definition": "Prolonged sluggishness of body or mind."
    },
    {
        "word": "levee",
        "partOfSpeech": "n.",
        "definition": "An embankment beside a river or stream or an arm of the sea, to prevent overflow."
    },
    {
        "word": "lever",
        "partOfSpeech": "n.",
        "definition": "That which exerts, or through which one may exert great power."
    },
    {
        "word": "leviathan",
        "partOfSpeech": "n.",
        "definition": "Any large animal, as a whale."
    },
    {
        "word": "levity",
        "partOfSpeech": "n.",
        "definition": "Frivolity."
    },
    {
        "word": "levy",
        "partOfSpeech": "v.",
        "definition": "To impose and collect by force or threat of force."
    },
    {
        "word": "lewd",
        "partOfSpeech": "adj.",
        "definition": "Characterized by lust or lasciviousness."
    },
    {
        "word": "lexicographer",
        "partOfSpeech": "n.",
        "definition": "One who makes dictionaries."
    },
    {
        "word": "lexicography",
        "partOfSpeech": "n.",
        "definition": "The making of dictionaries."
    },
    {
        "word": "lexicon",
        "partOfSpeech": "n.",
        "definition": "A dictionary."
    },
    {
        "word": "liable",
        "partOfSpeech": "adj.",
        "definition": "Justly or legally responsible."
    },
    {
        "word": "libel",
        "partOfSpeech": "n.",
        "definition": "Defamation."
    },
    {
        "word": "liberalism",
        "partOfSpeech": "n.",
        "definition": "Opposition to conservatism."
    },
    {
        "word": "liberate",
        "partOfSpeech": "v.",
        "definition": "To set free or release from bondage."
    },
    {
        "word": "licentious",
        "partOfSpeech": "adj.",
        "definition": "Wanton."
    },
    {
        "word": "licit",
        "partOfSpeech": "adj.",
        "definition": "Lawful."
    },
    {
        "word": "liege",
        "partOfSpeech": "adj.",
        "definition": "Sovereign."
    },
    {
        "word": "lien",
        "partOfSpeech": "n.",
        "definition": "A legal claim or hold on property, as security for a debt or charge."
    },
    {
        "word": "lieu",
        "partOfSpeech": "n.",
        "definition": "Stead."
    },
    {
        "word": "lifelike",
        "partOfSpeech": "adj.",
        "definition": "Realistic."
    },
    {
        "word": "lifelong",
        "partOfSpeech": "adj.",
        "definition": "Lasting or continuous through life."
    },
    {
        "word": "lifetime",
        "partOfSpeech": "n.",
        "definition": "The time that life continues."
    },
    {
        "word": "ligament",
        "partOfSpeech": "n.",
        "definition": "That which binds objects together."
    },
    {
        "word": "ligature",
        "partOfSpeech": "n.",
        "definition": "Anything that constricts, or serves for binding or tying."
    },
    {
        "word": "light-hearted",
        "partOfSpeech": "adj.",
        "definition": "Free from care."
    },
    {
        "word": "ligneous",
        "partOfSpeech": "adj.",
        "definition": "Having the texture of appearance of wood."
    },
    {
        "word": "likelihood",
        "partOfSpeech": "n.",
        "definition": "A probability."
    },
    {
        "word": "likely",
        "partOfSpeech": "adj.",
        "definition": "Plausible."
    },
    {
        "word": "liking",
        "partOfSpeech": "n.",
        "definition": "Fondness."
    },
    {
        "word": "limitation",
        "partOfSpeech": "n.",
        "definition": "A restriction."
    },
    {
        "word": "linear",
        "partOfSpeech": "adj.",
        "definition": "Of the nature of a line."
    },
    {
        "word": "liner",
        "partOfSpeech": "n.",
        "definition": "A vessel belonging to a steamship-line."
    },
    {
        "word": "lingo",
        "partOfSpeech": "n.",
        "definition": "Language."
    },
    {
        "word": "lingua",
        "partOfSpeech": "n.",
        "definition": "The tongue."
    },
    {
        "word": "lingual",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the use of the tongue in utterance."
    },
    {
        "word": "linguist",
        "partOfSpeech": "n.",
        "definition": "One who is acquainted with several languages."
    },
    {
        "word": "linguistics",
        "partOfSpeech": "n.",
        "definition": "The science of languages, or of the origin, history, and significance of words."
    },
    {
        "word": "liniment",
        "partOfSpeech": "n.",
        "definition": "A liquid preparation for rubbing on the skin in cases of bruises, inflammation, etc."
    },
    {
        "word": "liquefacient",
        "partOfSpeech": "adj.",
        "definition": "Possessing a liquefying nature or power."
    },
    {
        "word": "liquefy",
        "partOfSpeech": "v.",
        "definition": "To convert into a liquid or into liquid form."
    },
    {
        "word": "liqueur",
        "partOfSpeech": "n.",
        "definition": "An alcoholic cordial sweetened and flavored with aromatic substances."
    },
    {
        "word": "liquidate",
        "partOfSpeech": "v.",
        "definition": "To deliver the amount or value of."
    },
    {
        "word": "liquor",
        "partOfSpeech": "n.",
        "definition": "Any alcoholic or intoxicating liquid."
    },
    {
        "word": "listless",
        "partOfSpeech": "adj.",
        "definition": "Inattentive."
    },
    {
        "word": "literacy",
        "partOfSpeech": "n.",
        "definition": "The state or condition of knowing how to read and write."
    },
    {
        "word": "literal",
        "partOfSpeech": "adj.",
        "definition": "Following the exact words."
    },
    {
        "word": "literature",
        "partOfSpeech": "n.",
        "definition": "The written or printed productions of the human mind collectively."
    },
    {
        "word": "lithe",
        "partOfSpeech": "adj.",
        "definition": "Supple."
    },
    {
        "word": "lithesome",
        "partOfSpeech": "adj.",
        "definition": "Nimble."
    },
    {
        "word": "lithograph",
        "partOfSpeech": "n.",
        "definition": "A print made by printing from stone."
    },
    {
        "word": "lithotype",
        "partOfSpeech": "n.",
        "definition": "In engraving, an etched stone surface for printing."
    },
    {
        "word": "litigant",
        "partOfSpeech": "n.",
        "definition": "A party to a lawsuit."
    },
    {
        "word": "litigate",
        "partOfSpeech": "v.",
        "definition": "To cause to become the subject-matter of a suit at law."
    },
    {
        "word": "litigious",
        "partOfSpeech": "adj.",
        "definition": "Quarrelsome."
    },
    {
        "word": "littoral",
        "partOfSpeech": "adj.",
        "definition": "Of, pertaining to, or living on a shore."
    },
    {
        "word": "liturgy",
        "partOfSpeech": "n.",
        "definition": "A ritual."
    },
    {
        "word": "livelihood",
        "partOfSpeech": "n.",
        "definition": "Means of subsistence."
    },
    {
        "word": "livid",
        "partOfSpeech": "adj.",
        "definition": "Black-and-blue, as contused flesh."
    },
    {
        "word": "loam",
        "partOfSpeech": "n.",
        "definition": "A non-coherent mixture of sand and clay."
    },
    {
        "word": "loath",
        "partOfSpeech": "adj.",
        "definition": "Averse."
    },
    {
        "word": "loathe",
        "partOfSpeech": "v.",
        "definition": "To abominate."
    },
    {
        "word": "locative",
        "partOfSpeech": "adj.",
        "definition": "Indicating place, or the place where or wherein an action occurs."
    },
    {
        "word": "loch",
        "partOfSpeech": "n.",
        "definition": "A lake."
    },
    {
        "word": "locomotion",
        "partOfSpeech": "n.",
        "definition": "The act or power of moving from one place to another."
    },
    {
        "word": "lode",
        "partOfSpeech": "n.",
        "definition": "A somewhat continuous unstratified metal- bearing vein."
    },
    {
        "word": "lodgment",
        "partOfSpeech": "n.",
        "definition": "The act of furnishing with temporary quarters."
    },
    {
        "word": "logic",
        "partOfSpeech": "n.",
        "definition": "The science of correct thinking."
    },
    {
        "word": "logical",
        "partOfSpeech": "adj.",
        "definition": "Capable of or characterized by clear reasoning."
    },
    {
        "word": "logician",
        "partOfSpeech": "n.",
        "definition": "An expert reasoner."
    },
    {
        "word": "loiterer",
        "partOfSpeech": "n.",
        "definition": "One who consumes time idly."
    },
    {
        "word": "loneliness",
        "partOfSpeech": "n.",
        "definition": "Solitude."
    },
    {
        "word": "longevity",
        "partOfSpeech": "n.",
        "definition": "Unusually prolonged life."
    },
    {
        "word": "loot",
        "partOfSpeech": "v.",
        "definition": "To plunder."
    },
    {
        "word": "loquacious",
        "partOfSpeech": "adj.",
        "definition": "Talkative."
    },
    {
        "word": "lordling",
        "partOfSpeech": "n.",
        "definition": "A little lord."
    },
    {
        "word": "lough",
        "partOfSpeech": "n.",
        "definition": "A lake or loch."
    },
    {
        "word": "louse",
        "partOfSpeech": "n.",
        "definition": "A small insect parasitic on and sucking the blood of mammals."
    },
    {
        "word": "lovable",
        "partOfSpeech": "adj.",
        "definition": "Amiable."
    },
    {
        "word": "low-spirited",
        "partOfSpeech": "adj.",
        "definition": "Despondent."
    },
    {
        "word": "lowly",
        "partOfSpeech": "adv.",
        "definition": "Rudely."
    },
    {
        "word": "lucid",
        "partOfSpeech": "adj.",
        "definition": "Mentally sound."
    },
    {
        "word": "lucrative",
        "partOfSpeech": "adj.",
        "definition": "Highly profitable."
    },
    {
        "word": "ludicrous",
        "partOfSpeech": "adj.",
        "definition": "Laughable."
    },
    {
        "word": "luminary",
        "partOfSpeech": "n.",
        "definition": "One of the heavenly bodies as a source of light."
    },
    {
        "word": "luminescent",
        "partOfSpeech": "adj.",
        "definition": "Showing increase of light."
    },
    {
        "word": "luminescence",
        "partOfSpeech": "n.",
        "definition": "Showing increase."
    },
    {
        "word": "luminosity",
        "partOfSpeech": "n.",
        "definition": "The quality of giving or radiating light."
    },
    {
        "word": "luminous",
        "partOfSpeech": "adj.",
        "definition": "Giving or radiating light."
    },
    {
        "word": "lunacy",
        "partOfSpeech": "n.",
        "definition": "Mental unsoundness."
    },
    {
        "word": "lunar",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the moon."
    },
    {
        "word": "lunatic",
        "partOfSpeech": "n.",
        "definition": "An insane person."
    },
    {
        "word": "lune",
        "partOfSpeech": "n.",
        "definition": "The moon."
    },
    {
        "word": "lurid",
        "partOfSpeech": "adj.",
        "definition": "Ghastly and sensational."
    },
    {
        "word": "luscious",
        "partOfSpeech": "adj.",
        "definition": "Rich, sweet, and delicious."
    },
    {
        "word": "lustrous",
        "partOfSpeech": "adj.",
        "definition": "Shining."
    },
    {
        "word": "luxuriance",
        "partOfSpeech": "n.",
        "definition": "Excessive or superfluous growth or quantity."
    },
    {
        "word": "luxuriant",
        "partOfSpeech": "adj.",
        "definition": "Abundant or superabundant in growth."
    },
    {
        "word": "luxuriate",
        "partOfSpeech": "v.",
        "definition": "To live sumptuously."
    },
    {
        "word": "lying",
        "partOfSpeech": "n.",
        "definition": "Untruthfulness."
    },
    {
        "word": "lyre",
        "partOfSpeech": "n.",
        "definition": "One of the most ancient of stringed instruments of the harp class."
    },
    {
        "word": "lyric",
        "partOfSpeech": "adj.",
        "definition": "Fitted for expression in song."
    },
    {
        "word": "macadamize",
        "partOfSpeech": "v.",
        "definition": "To cover or pave, as a path or roadway, with small broken stone."
    },
    {
        "word": "machinery",
        "partOfSpeech": "n.",
        "definition": "The parts of a machine or engine, taken collectively."
    },
    {
        "word": "machinist",
        "partOfSpeech": "n.",
        "definition": "One who makes or repairs machines, or uses metal-working tools."
    },
    {
        "word": "macrocosm",
        "partOfSpeech": "n.",
        "definition": "The whole of any sphere or department of nature or knowledge to which man is related."
    },
    {
        "word": "madden",
        "partOfSpeech": "v.",
        "definition": "To inflame with passion."
    },
    {
        "word": "Madonna",
        "partOfSpeech": "n.",
        "definition": "A painted or sculptured representation of the Virgin, usually with the infant Jesus."
    },
    {
        "word": "magician",
        "partOfSpeech": "n.",
        "definition": "A sorcerer."
    },
    {
        "word": "magisterial",
        "partOfSpeech": "adj.",
        "definition": "Having an air of authority."
    },
    {
        "word": "magistracy",
        "partOfSpeech": "n.",
        "definition": "The office or dignity of a magistrate."
    },
    {
        "word": "magnanimous",
        "partOfSpeech": "adj.",
        "definition": "Generous in treating or judging others."
    },
    {
        "word": "magnate",
        "partOfSpeech": "n.",
        "definition": "A person of rank or importance."
    },
    {
        "word": "magnet",
        "partOfSpeech": "n.",
        "definition": "A body possessing that peculiar form of polarity found in nature in the lodestone."
    },
    {
        "word": "magnetize",
        "partOfSpeech": "v.",
        "definition": "To make a magnet of, permanently, or temporarily."
    },
    {
        "word": "magnificence",
        "partOfSpeech": "n.",
        "definition": "The exhibition of greatness of action, character, intellect, wealth, or power."
    },
    {
        "word": "magnificent",
        "partOfSpeech": "adj.",
        "definition": "Grand or majestic in appearance, quality, or action."
    },
    {
        "word": "magnitude",
        "partOfSpeech": "n.",
        "definition": "Importance."
    },
    {
        "word": "maharaja",
        "partOfSpeech": "n.",
        "definition": "A great Hindu prince."
    },
    {
        "word": "maidenhood",
        "partOfSpeech": "n.",
        "definition": "Virginity."
    },
    {
        "word": "maintain",
        "partOfSpeech": "v.",
        "definition": "To hold or preserve in any particular state or condition."
    },
    {
        "word": "maintenance",
        "partOfSpeech": "n.",
        "definition": "That which supports or sustains."
    },
    {
        "word": "maize",
        "partOfSpeech": "n.",
        "definition": "Indian corn: usually in the United States called simply corn."
    },
    {
        "word": "makeup",
        "partOfSpeech": "n.",
        "definition": "The arrangements or combination of the parts of which anything is composed."
    },
    {
        "word": "malady",
        "partOfSpeech": "n.",
        "definition": "Any physical disease or disorder, especially a chronic or deep-seated one."
    },
    {
        "word": "malaria",
        "partOfSpeech": "n.",
        "definition": "A fever characterized by alternating chills, fever, and sweating."
    },
    {
        "word": "malcontent",
        "partOfSpeech": "n.",
        "definition": "One who is dissatisfied with the existing state of affairs."
    },
    {
        "word": "malediction",
        "partOfSpeech": "n.",
        "definition": "The calling down of a curse or curses."
    },
    {
        "word": "malefactor",
        "partOfSpeech": "n.",
        "definition": "One who injures another."
    },
    {
        "word": "maleficent",
        "partOfSpeech": "adj.",
        "definition": "Mischievous."
    },
    {
        "word": "malevolence",
        "partOfSpeech": "n.",
        "definition": "Ill will."
    },
    {
        "word": "malevolent",
        "partOfSpeech": "adj.",
        "definition": "Wishing evil to others."
    },
    {
        "word": "malign",
        "partOfSpeech": "v.",
        "definition": "To speak evil of, especially to do so falsely and severely."
    },
    {
        "word": "malignant",
        "partOfSpeech": "adj.",
        "definition": "Evil in nature or tending to do great harm or mischief."
    },
    {
        "word": "malleable",
        "partOfSpeech": "adj.",
        "definition": "Pliant."
    },
    {
        "word": "mallet",
        "partOfSpeech": "n.",
        "definition": "A wooden hammer."
    },
    {
        "word": "maltreat",
        "partOfSpeech": "v.",
        "definition": "To treat ill, unkindly, roughly, or abusively."
    },
    {
        "word": "man-trap",
        "partOfSpeech": "n.",
        "definition": "A place or structure dangerous to human life."
    },
    {
        "word": "mandate",
        "partOfSpeech": "n.",
        "definition": "A command."
    },
    {
        "word": "mandatory",
        "partOfSpeech": "adj.",
        "definition": "Expressive of positive command, as distinguished from merely directory."
    },
    {
        "word": "mane",
        "partOfSpeech": "n.",
        "definition": "The long hair growing upon and about the neck of certain animals, as the horse and the lion."
    },
    {
        "word": "man-eater",
        "partOfSpeech": "n.",
        "definition": "An animal that devours human beings."
    },
    {
        "word": "maneuver",
        "partOfSpeech": "v.",
        "definition": "To make adroit or artful moves: manage affairs by strategy."
    },
    {
        "word": "mania",
        "partOfSpeech": "n.",
        "definition": "Insanity."
    },
    {
        "word": "maniac",
        "partOfSpeech": "n.",
        "definition": "a person raving with madness."
    },
    {
        "word": "manifesto",
        "partOfSpeech": "n.",
        "definition": "A public declaration, making announcement, explanation or defense of intentions, or motives."
    },
    {
        "word": "manlike",
        "partOfSpeech": "adj.",
        "definition": "Like a man."
    },
    {
        "word": "manliness",
        "partOfSpeech": "n.",
        "definition": "The qualities characteristic of a true man, as bravery, resolution, etc."
    },
    {
        "word": "mannerism",
        "partOfSpeech": "n.",
        "definition": "Constant or excessive adherence to one manner, style, or peculiarity, as of action or conduct."
    },
    {
        "word": "manor",
        "partOfSpeech": "n.",
        "definition": "The landed estate of a lord or nobleman."
    },
    {
        "word": "mantel",
        "partOfSpeech": "n.",
        "definition": "The facing, sometimes richly ornamented, about a fireplace, including the usual shelf above it."
    },
    {
        "word": "mantle",
        "partOfSpeech": "n.",
        "definition": "A cloak."
    },
    {
        "word": "manufacturer",
        "partOfSpeech": "n.",
        "definition": "A person engaged in manufacturing as a business."
    },
    {
        "word": "manumission",
        "partOfSpeech": "n.",
        "definition": "Emancipation."
    },
    {
        "word": "manumit",
        "partOfSpeech": "v.",
        "definition": "To set free from bondage."
    },
    {
        "word": "marine",
        "partOfSpeech": "adj.",
        "definition": "Of or pertaining to the sea or matters connected with the sea."
    },
    {
        "word": "maritime",
        "partOfSpeech": "adj.",
        "definition": "Situated on or near the sea."
    },
    {
        "word": "maroon",
        "partOfSpeech": "v.",
        "definition": "To put ashore and abandon (a person) on a desolate coast or island."
    },
    {
        "word": "martial",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to war or military operations."
    },
    {
        "word": "Martian",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to Mars, either the Roman god of war or the planet."
    },
    {
        "word": "martyrdom",
        "partOfSpeech": "n.",
        "definition": "Submission to death or persecution for the sake of faith or principle."
    },
    {
        "word": "marvel",
        "partOfSpeech": "v.",
        "definition": "To be astonished and perplexed because of (something)."
    },
    {
        "word": "masonry",
        "partOfSpeech": "n.",
        "definition": "The art or work of constructing, as buildings, walls, etc., with regularly arranged stones."
    },
    {
        "word": "masquerade",
        "partOfSpeech": "n.",
        "definition": "A social party composed of persons masked and costumed so as to be disguised."
    },
    {
        "word": "massacre",
        "partOfSpeech": "n.",
        "definition": "The unnecessary and indiscriminate killing of human beings."
    },
    {
        "word": "massive",
        "partOfSpeech": "adj.",
        "definition": "Of considerable bulk and weight."
    },
    {
        "word": "masterpiece",
        "partOfSpeech": "n.",
        "definition": "A superior production."
    },
    {
        "word": "mastery",
        "partOfSpeech": "n.",
        "definition": "The attainment of superior skill."
    },
    {
        "word": "material",
        "partOfSpeech": "n.",
        "definition": "That of which anything is composed or may be constructed."
    },
    {
        "word": "materialize",
        "partOfSpeech": "v.",
        "definition": "To take perceptible or substantial form."
    },
    {
        "word": "maternal",
        "partOfSpeech": "adj.",
        "definition": "Pertaining or peculiar to a mother or to motherhood."
    },
    {
        "word": "matinee",
        "partOfSpeech": "n.",
        "definition": "An entertainment (especially theatrical) held in the daytime."
    },
    {
        "word": "matricide",
        "partOfSpeech": "n.",
        "definition": "The killing, especially the murdering, of one's mother."
    },
    {
        "word": "matrimony",
        "partOfSpeech": "n.",
        "definition": "The union of a man and a woman in marriage."
    },
    {
        "word": "matrix",
        "partOfSpeech": "n.",
        "definition": "That which contains and gives shape or form to anything."
    },
    {
        "word": "matter of fact",
        "partOfSpeech": "n.",
        "definition": "Something that has actual and undeniable existence or reality."
    },
    {
        "word": "maudlin",
        "partOfSpeech": "adj.",
        "definition": "Foolishly and tearfully affectionate."
    },
    {
        "word": "mausoleum",
        "partOfSpeech": "n.",
        "definition": "A tomb of more than ordinary size or architectural pretensions."
    },
    {
        "word": "mawkish",
        "partOfSpeech": "adj.",
        "definition": "Sickening or insipid."
    },
    {
        "word": "maxim",
        "partOfSpeech": "n.",
        "definition": "A principle accepted as true and acted on as a rule or guide."
    },
    {
        "word": "maze",
        "partOfSpeech": "n.",
        "definition": "A labyrinth."
    },
    {
        "word": "mead",
        "partOfSpeech": "n.",
        "definition": "A meadow."
    },
    {
        "word": "meager",
        "partOfSpeech": "adj.",
        "definition": "scanty."
    },
    {
        "word": "mealy-mouthed",
        "partOfSpeech": "adj.",
        "definition": "Afraid to express facts or opinions plainly."
    },
    {
        "word": "meander",
        "partOfSpeech": "v.",
        "definition": "To wind and turn while proceeding in a course."
    },
    {
        "word": "mechanics",
        "partOfSpeech": "n.",
        "definition": "The branch of physics that treats the phenomena caused by the action of forces."
    },
    {
        "word": "medallion",
        "partOfSpeech": "n.",
        "definition": "A large medal."
    },
    {
        "word": "meddlesome",
        "partOfSpeech": "adj.",
        "definition": "Interfering."
    },
    {
        "word": "medial",
        "partOfSpeech": "adj.",
        "definition": "Of or pertaining to the middle."
    },
    {
        "word": "mediate",
        "partOfSpeech": "v.",
        "definition": "To effect by negotiating as an agent between parties."
    },
    {
        "word": "medicine",
        "partOfSpeech": "n.",
        "definition": "A substance possessing or reputed to possess curative or remedial properties."
    },
    {
        "word": "medieval",
        "partOfSpeech": "adj.",
        "definition": "Belonging or relating to or descriptive of the middle ages."
    },
    {
        "word": "mediocre",
        "partOfSpeech": "adj.",
        "definition": "Ordinary."
    },
    {
        "word": "meditation",
        "partOfSpeech": "n.",
        "definition": "The turning or revolving of a subject in the mind."
    },
    {
        "word": "medley",
        "partOfSpeech": "n.",
        "definition": "A composition of different songs or parts of songs arranged to run as a continuous whole."
    },
    {
        "word": "meliorate",
        "partOfSpeech": "v.",
        "definition": "To make better or improve, as in quality or social or physical condition."
    },
    {
        "word": "mellifluous",
        "partOfSpeech": "adj.",
        "definition": "Sweetly or smoothly flowing."
    },
    {
        "word": "melodious",
        "partOfSpeech": "adj.",
        "definition": "Characterized by a sweet succession of sounds."
    },
    {
        "word": "melodrama",
        "partOfSpeech": "n.",
        "definition": "A drama with a romantic story or plot and sensational situation and incidents."
    },
    {
        "word": "memento",
        "partOfSpeech": "n.",
        "definition": "A souvenir."
    },
    {
        "word": "memorable",
        "partOfSpeech": "adj.",
        "definition": "Noteworthy."
    },
    {
        "word": "menace",
        "partOfSpeech": "n.",
        "definition": "A threat."
    },
    {
        "word": "menagerie",
        "partOfSpeech": "n.",
        "definition": "A collection of wild animals, especially when kept for exhibition."
    },
    {
        "word": "mendacious",
        "partOfSpeech": "adj.",
        "definition": "Untrue."
    },
    {
        "word": "mendicant",
        "partOfSpeech": "n.",
        "definition": "A beggar."
    },
    {
        "word": "mentality",
        "partOfSpeech": "n.",
        "definition": "Intellectuality."
    },
    {
        "word": "mentor",
        "partOfSpeech": "n.",
        "definition": "A wise and faithful teacher, guide, and friend."
    },
    {
        "word": "mercantile",
        "partOfSpeech": "adj.",
        "definition": "Conducted or acting on business principles; commercial."
    },
    {
        "word": "mercenary",
        "partOfSpeech": "adj.",
        "definition": "Greedy"
    },
    {
        "word": "merciful",
        "partOfSpeech": "adj.",
        "definition": "Disposed to pity and forgive."
    },
    {
        "word": "merciless",
        "partOfSpeech": "adj.",
        "definition": "Cruel."
    },
    {
        "word": "meretricious",
        "partOfSpeech": "adj.",
        "definition": "Alluring by false or gaudy show."
    },
    {
        "word": "mesmerize",
        "partOfSpeech": "v.",
        "definition": "To hypnotize."
    },
    {
        "word": "messieurs",
        "partOfSpeech": "n.",
        "definition": "pl. Gentlemen."
    },
    {
        "word": "metal",
        "partOfSpeech": "n.",
        "definition": "An element that forms a base by combining with oxygen, is usually hard, heavy, and lustrous."
    },
    {
        "word": "metallurgy",
        "partOfSpeech": "n.",
        "definition": "The art or science of extracting a metal from ores, as by smelting."
    },
    {
        "word": "metamorphosis",
        "partOfSpeech": "n.",
        "definition": "A passing from one form or shape into another."
    },
    {
        "word": "metaphor",
        "partOfSpeech": "n.",
        "definition": "A figure of speech in which one object is likened to another, by speaking as if the other."
    },
    {
        "word": "metaphysical",
        "partOfSpeech": "adj.",
        "definition": "Philosophical."
    },
    {
        "word": "metaphysician",
        "partOfSpeech": "n.",
        "definition": "One skilled in metaphysics."
    },
    {
        "word": "metaphysics",
        "partOfSpeech": "n.",
        "definition": "The principles of philosophy as applied to explain the methods of any particular science."
    },
    {
        "word": "mete",
        "partOfSpeech": "v.",
        "definition": "To apportion."
    },
    {
        "word": "metempsychosis",
        "partOfSpeech": "n.",
        "definition": "Transition of the soul of a human being at death into another body, whether human or beast."
    },
    {
        "word": "meticulous",
        "partOfSpeech": "adj.",
        "definition": "Over-cautious."
    },
    {
        "word": "metonymy",
        "partOfSpeech": "n.",
        "definition": "A figure of speech that consists in the naming of a thing by one of its attributes."
    },
    {
        "word": "metric",
        "partOfSpeech": "adj.",
        "definition": "Relating to measurement."
    },
    {
        "word": "metronome",
        "partOfSpeech": "n.",
        "definition": "An instrument for indicating and marking exact time in music."
    },
    {
        "word": "metropolis",
        "partOfSpeech": "n.",
        "definition": "A chief city, either the capital or the largest or most important city of a state."
    },
    {
        "word": "metropolitan",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to a chief city."
    },
    {
        "word": "mettle",
        "partOfSpeech": "n.",
        "definition": "Courage."
    },
    {
        "word": "mettlesome",
        "partOfSpeech": "adj.",
        "definition": "Having courage or spirit."
    },
    {
        "word": "microcosm",
        "partOfSpeech": "n.",
        "definition": "The world or universe on a small scale."
    },
    {
        "word": "micrometer",
        "partOfSpeech": "n.",
        "definition": "An instrument for measuring very small angles or dimensions."
    },
    {
        "word": "microphone",
        "partOfSpeech": "n.",
        "definition": "An apparatus for magnifying faint sounds."
    },
    {
        "word": "microscope",
        "partOfSpeech": "n.",
        "definition": "An instrument for assisting the eye in the vision of minute objects or features of objects."
    },
    {
        "word": "microscopic",
        "partOfSpeech": "adj.",
        "definition": "Adapted to or characterized by minute observation."
    },
    {
        "word": "microscopy",
        "partOfSpeech": "n.",
        "definition": "The art of examing objects with the microscope."
    },
    {
        "word": "midsummer",
        "partOfSpeech": "n.",
        "definition": "The middle of the summer."
    },
    {
        "word": "midwife",
        "partOfSpeech": "n.",
        "definition": "A woman who makes a business of assisting at childbirth."
    },
    {
        "word": "mien",
        "partOfSpeech": "n.",
        "definition": "The external appearance or manner of a person."
    },
    {
        "word": "migrant",
        "partOfSpeech": "adj.",
        "definition": "Wandering."
    },
    {
        "word": "migrate",
        "partOfSpeech": "v.",
        "definition": "To remove or pass from one country, region, or habitat to another."
    },
    {
        "word": "migratory",
        "partOfSpeech": "adj.",
        "definition": "Wandering."
    },
    {
        "word": "mileage",
        "partOfSpeech": "n.",
        "definition": "A distance in miles."
    },
    {
        "word": "militant",
        "partOfSpeech": "adj.",
        "definition": "Of a warlike or combative disposition or tendency."
    },
    {
        "word": "militarism",
        "partOfSpeech": "n.",
        "definition": "A policy of maintaining great standing armies."
    },
    {
        "word": "militate",
        "partOfSpeech": "v.",
        "definition": "To have weight or influence (in determining a question)."
    },
    {
        "word": "militia",
        "partOfSpeech": "n.",
        "definition": "Those citizens, collectively, who are enrolled and drilled in temporary military organizations."
    },
    {
        "word": "Milky Way",
        "partOfSpeech": "n.",
        "definition": "The galaxy."
    },
    {
        "word": "millet",
        "partOfSpeech": "n.",
        "definition": "A grass cultivated for forage and cereal."
    },
    {
        "word": "mimic",
        "partOfSpeech": "v.",
        "definition": "To imitate the speech or actions of."
    },
    {
        "word": "miniature",
        "partOfSpeech": "adj.",
        "definition": "Much smaller than reality or that the normal size."
    },
    {
        "word": "minimize",
        "partOfSpeech": "v.",
        "definition": "To reduce to the smallest possible amount or degree."
    },
    {
        "word": "minion",
        "partOfSpeech": "n.",
        "definition": "A servile favorite."
    },
    {
        "word": "ministration",
        "partOfSpeech": "n.",
        "definition": "Any religious ceremonial."
    },
    {
        "word": "ministry",
        "partOfSpeech": "n.",
        "definition": "A service."
    },
    {
        "word": "minority",
        "partOfSpeech": "n.",
        "definition": "The smaller in number of two portions into which a number or a group is divided."
    },
    {
        "word": "minute",
        "partOfSpeech": "adj.",
        "definition": "Exceedingly small in extent or quantity."
    },
    {
        "word": "minutia",
        "partOfSpeech": "n.",
        "definition": "A small or unimportant particular or detail."
    },
    {
        "word": "mirage",
        "partOfSpeech": "n.",
        "definition": "An optical effect looking like a sheet of water in the desert."
    },
    {
        "word": "misadventure",
        "partOfSpeech": "n.",
        "definition": "An unlucky acci dent."
    },
    {
        "word": "misanthropic",
        "partOfSpeech": "adj.",
        "definition": "Hating mankind."
    },
    {
        "word": "misanthropy",
        "partOfSpeech": "n.",
        "definition": "Hatred of mankind."
    },
    {
        "word": "misapprehend",
        "partOfSpeech": "v.",
        "definition": "To misunderstand."
    },
    {
        "word": "misbehave",
        "partOfSpeech": "v.",
        "definition": "To behave ill."
    },
    {
        "word": "misbehavior",
        "partOfSpeech": "n.",
        "definition": "Ill or improper behavior."
    },
    {
        "word": "mischievous",
        "partOfSpeech": "adj.",
        "definition": "Fond of tri cks."
    },
    {
        "word": "miscount",
        "partOfSpeech": "v.",
        "definition": "To make a mistake in counting."
    },
    {
        "word": "miscreant",
        "partOfSpeech": "n.",
        "definition": "A villain."
    },
    {
        "word": "misdeed",
        "partOfSpeech": "n.",
        "definition": "A wrong or improper act."
    },
    {
        "word": "misdemeanor",
        "partOfSpeech": "n.",
        "definition": "Evil conduct, small crime."
    },
    {
        "word": "miser",
        "partOfSpeech": "n.",
        "definition": "A person given to saving and hoarding unduly."
    },
    {
        "word": "mishap",
        "partOfSpeech": "n.",
        "definition": "Misfortune."
    },
    {
        "word": "misinterpret",
        "partOfSpeech": "v.",
        "definition": "To misunderstand."
    },
    {
        "word": "mislay",
        "partOfSpeech": "v.",
        "definition": "To misplace."
    },
    {
        "word": "mismanage",
        "partOfSpeech": "v.",
        "definition": "To manage badly, improperly, or unskillfully."
    },
    {
        "word": "misnomer",
        "partOfSpeech": "n.",
        "definition": "A name wrongly or mistakenly applied."
    },
    {
        "word": "misogamy",
        "partOfSpeech": "n.",
        "definition": "Hatred of marriage."
    },
    {
        "word": "misogyny",
        "partOfSpeech": "n.",
        "definition": "Hatred of women."
    },
    {
        "word": "misplace",
        "partOfSpeech": "v.",
        "definition": "To put into a wrong place."
    },
    {
        "word": "misrepresent",
        "partOfSpeech": "v.",
        "definition": "To give a wrong impression."
    },
    {
        "word": "misrule",
        "partOfSpeech": "v.",
        "definition": "To misgovern."
    },
    {
        "word": "missal",
        "partOfSpeech": "n.",
        "definition": "The book containing the service for the celebration of mass."
    },
    {
        "word": "missile",
        "partOfSpeech": "n.",
        "definition": "Any object, especially a weapon, thrown or intended to be thrown."
    },
    {
        "word": "missive",
        "partOfSpeech": "n.",
        "definition": "A message in writing."
    },
    {
        "word": "mistrust",
        "partOfSpeech": "v.",
        "definition": "To regard with suspicion or jealousy."
    },
    {
        "word": "misty",
        "partOfSpeech": "adj.",
        "definition": "Lacking clearness"
    },
    {
        "word": "misunderstand",
        "partOfSpeech": "v.",
        "definition": "To Take in a wrong sense."
    },
    {
        "word": "misuse",
        "partOfSpeech": "v.",
        "definition": "To maltreat."
    },
    {
        "word": "mite",
        "partOfSpeech": "n.",
        "definition": "A very small amount, portion, or particle."
    },
    {
        "word": "miter",
        "partOfSpeech": "n.",
        "definition": "The junction of two bodies at an equally divided angle."
    },
    {
        "word": "mitigate",
        "partOfSpeech": "v.",
        "definition": "To make milder or more endurable. mnemonics n . A system of principles and formulas designed to assist the recollection in certain instances."
    },
    {
        "word": "moat",
        "partOfSpeech": "n.",
        "definition": "A ditch on the outside of a fortress wall."
    },
    {
        "word": "mobocracy",
        "partOfSpeech": "n.",
        "definition": "Lawless control of public affairs by the mob or populace."
    },
    {
        "word": "moccasin",
        "partOfSpeech": "n.",
        "definition": "A foot-covering made of soft leather or bu ckskin."
    },
    {
        "word": "mockery",
        "partOfSpeech": "n.",
        "definition": "Ridicule."
    },
    {
        "word": "moderation",
        "partOfSpeech": "n.",
        "definition": "Temperance."
    },
    {
        "word": "moderator",
        "partOfSpeech": "n.",
        "definition": "The presiding officer of a meeting."
    },
    {
        "word": "modernity",
        "partOfSpeech": "n.",
        "definition": "The state or character of being modern."
    },
    {
        "word": "modernize",
        "partOfSpeech": "v.",
        "definition": "To make characteristic of the present or of recent times."
    },
    {
        "word": "modification",
        "partOfSpeech": "n.",
        "definition": "A change."
    },
    {
        "word": "modify",
        "partOfSpeech": "v.",
        "definition": "To make somewhat different."
    },
    {
        "word": "modish",
        "partOfSpeech": "adj.",
        "definition": "Fashionable."
    },
    {
        "word": "modulate",
        "partOfSpeech": "v.",
        "definition": "To vary in tone, inflection, pitch or other quality of sound."
    },
    {
        "word": "mollify",
        "partOfSpeech": "v.",
        "definition": "To soothe."
    },
    {
        "word": "molt",
        "partOfSpeech": "v.",
        "definition": "To cast off, as hair, feathers, etc."
    },
    {
        "word": "momentary",
        "partOfSpeech": "adj.",
        "definition": "Lasting but a short time."
    },
    {
        "word": "momentous",
        "partOfSpeech": "adj.",
        "definition": "Very significant."
    },
    {
        "word": "momentum",
        "partOfSpeech": "n.",
        "definition": "An impetus."
    },
    {
        "word": "monarchy",
        "partOfSpeech": "n.",
        "definition": "Government by a single, sovereign ruler."
    },
    {
        "word": "monastery",
        "partOfSpeech": "n.",
        "definition": "A dwelling-place occupied in common by persons under religious vows of seclusion."
    },
    {
        "word": "monetary",
        "partOfSpeech": "adj.",
        "definition": "Financial."
    },
    {
        "word": "mongrel",
        "partOfSpeech": "n.",
        "definition": "The progeny resulting from the crossing of different breeds or varieties."
    },
    {
        "word": "monition",
        "partOfSpeech": "n.",
        "definition": "Friendly counsel given by way of warning and implying caution or reproof."
    },
    {
        "word": "monitory",
        "partOfSpeech": "n.",
        "definition": "Admonition or warning."
    },
    {
        "word": "monocracy",
        "partOfSpeech": "n.",
        "definition": "Government by a single person."
    },
    {
        "word": "monogamy",
        "partOfSpeech": "n.",
        "definition": "The habit of pairing, or having but one mate."
    },
    {
        "word": "monogram",
        "partOfSpeech": "n.",
        "definition": "A character consisting of two or more letters interwoven into one, usually initials of a name."
    },
    {
        "word": "monograph",
        "partOfSpeech": "n.",
        "definition": "A treatise discussing a single subject or branch of a subject."
    },
    {
        "word": "monolith",
        "partOfSpeech": "n.",
        "definition": "Any structure or sculpture in stone formed of a single piece."
    },
    {
        "word": "monologue",
        "partOfSpeech": "n.",
        "definition": "A story or drama told or performed by one person."
    },
    {
        "word": "monomania",
        "partOfSpeech": "n.",
        "definition": "The unreasonable pursuit of one idea."
    },
    {
        "word": "monopoly",
        "partOfSpeech": "n.",
        "definition": "The control of a thing, as a commodity, to enable a person to raise its price."
    },
    {
        "word": "monosyllable",
        "partOfSpeech": "n.",
        "definition": "A word of one syllable."
    },
    {
        "word": "monotone",
        "partOfSpeech": "n.",
        "definition": "The sameness or monotony of utterance."
    },
    {
        "word": "monotonous",
        "partOfSpeech": "adj.",
        "definition": "Unchanging and tedious."
    },
    {
        "word": "monotony",
        "partOfSpeech": "n.",
        "definition": "A lack of variety."
    },
    {
        "word": "monsieur",
        "partOfSpeech": "n.",
        "definition": "A French title of respect, equivalent to Mr. and sir."
    },
    {
        "word": "monstrosity",
        "partOfSpeech": "n.",
        "definition": "Anything unnaturally huge or distorted."
    },
    {
        "word": "moonbeam",
        "partOfSpeech": "n.",
        "definition": "A ray of moonlight."
    },
    {
        "word": "morale",
        "partOfSpeech": "n.",
        "definition": "A state of mind with reference to confidence, courage, zeal, and the like."
    },
    {
        "word": "moralist",
        "partOfSpeech": "n.",
        "definition": "A writer on ethics."
    },
    {
        "word": "morality",
        "partOfSpeech": "n.",
        "definition": "Virtue."
    },
    {
        "word": "moralize",
        "partOfSpeech": "v.",
        "definition": "To render virtuous."
    },
    {
        "word": "moratorium",
        "partOfSpeech": "n.",
        "definition": "An emergency legislation authorizing a government suspend some action temporarily."
    },
    {
        "word": "morbid",
        "partOfSpeech": "adj.",
        "definition": "Caused by or denoting a diseased or unsound condition of body or mind."
    },
    {
        "word": "mordacious",
        "partOfSpeech": "adj.",
        "definition": "Biting or giving to biting."
    },
    {
        "word": "mordant",
        "partOfSpeech": "adj.",
        "definition": "Biting."
    },
    {
        "word": "moribund",
        "partOfSpeech": "adj.",
        "definition": "On the point of dying."
    },
    {
        "word": "morose",
        "partOfSpeech": "adj.",
        "definition": "Gloomy."
    },
    {
        "word": "morphology",
        "partOfSpeech": "n.",
        "definition": "the science of organic forms."
    },
    {
        "word": "motley",
        "partOfSpeech": "adj.",
        "definition": "Composed of heterogeneous or inharmonious elements."
    },
    {
        "word": "motto",
        "partOfSpeech": "n.",
        "definition": "An expressive word or pithy sentence enunciating some guiding rule of life, or faith."
    },
    {
        "word": "mountaineer",
        "partOfSpeech": "n.",
        "definition": "One who travels among or climbs mountains for pleasure or exercise."
    },
    {
        "word": "mountainous",
        "partOfSpeech": "adj.",
        "definition": "Full of or abounding in mountains."
    },
    {
        "word": "mouthful",
        "partOfSpeech": "n.",
        "definition": "As much as can be or is usually put into the or exercise."
    },
    {
        "word": "muddle",
        "partOfSpeech": "v.",
        "definition": "To confuse or becloud, especially with or as with drink."
    },
    {
        "word": "muffle",
        "partOfSpeech": "v.",
        "definition": "To deaden the sound of, as by wraps."
    },
    {
        "word": "mulatto",
        "partOfSpeech": "n.",
        "definition": "The offspring of a white person and a black person."
    },
    {
        "word": "muleteer",
        "partOfSpeech": "n.",
        "definition": "A mule-driver."
    },
    {
        "word": "multiform",
        "partOfSpeech": "adj.",
        "definition": "Having many shapes, or appearances."
    },
    {
        "word": "multiplicity",
        "partOfSpeech": "n.",
        "definition": "the condition of being manifold or very various."
    },
    {
        "word": "mundane",
        "partOfSpeech": "adj.",
        "definition": "Worldly, as opposed to spiritual or celestial."
    },
    {
        "word": "municipal",
        "partOfSpeech": "adj.",
        "definition": "Of or pertaining to a town or city, or to its corporate or local government."
    },
    {
        "word": "municipality",
        "partOfSpeech": "n.",
        "definition": "A district enjoying municipal government."
    },
    {
        "word": "munificence",
        "partOfSpeech": "n.",
        "definition": "A giving characterized by generous motives and extraordinary liberality."
    },
    {
        "word": "munificent",
        "partOfSpeech": "adj.",
        "definition": "Extraordinarily generous."
    },
    {
        "word": "muster",
        "partOfSpeech": "n.",
        "definition": "An assemblage or review of troops for parade or inspection, or for numbering o ff."
    },
    {
        "word": "mutation",
        "partOfSpeech": "n.",
        "definition": "The act or process of change."
    },
    {
        "word": "mutilate",
        "partOfSpeech": "v.",
        "definition": "To disfigure."
    },
    {
        "word": "mutiny",
        "partOfSpeech": "n.",
        "definition": "Rebellion against lawful or constituted authority."
    },
    {
        "word": "myriad",
        "partOfSpeech": "n.",
        "definition": "A vast indefinite number."
    },
    {
        "word": "mystic",
        "partOfSpeech": "n.",
        "definition": "One who professes direct divine illumination, or relies upon meditation to acquire truth."
    },
    {
        "word": "mystification",
        "partOfSpeech": "n.",
        "definition": "The act of artfully perplexing."
    },
    {
        "word": "myth",
        "partOfSpeech": "n.",
        "definition": "A fictitious narrative presented as historical, but without any basis of fact."
    },
    {
        "word": "mythology",
        "partOfSpeech": "n.",
        "definition": "The whole body of legends cherished by a race concerning gods and heroes."
    },
    {
        "word": "nameless",
        "partOfSpeech": "adj.",
        "definition": "Having no fame or reputation."
    },
    {
        "word": "naphtha",
        "partOfSpeech": "n.",
        "definition": "A light, colorless, volatile, inflammable oil used as a solvent, as in manufacture of paints."
    },
    {
        "word": "Narcissus",
        "partOfSpeech": "n.",
        "definition": "The son of the Athenian river-god Cephisus, fabled to have fallen in love with his reflection."
    },
    {
        "word": "narrate",
        "partOfSpeech": "v.",
        "definition": "To tell a story."
    },
    {
        "word": "narration",
        "partOfSpeech": "n.",
        "definition": "The act of recounting the particulars of an event in the order of time or occurrence."
    },
    {
        "word": "narrative",
        "partOfSpeech": "n.",
        "definition": "An orderly continuous account of the successive particulars of an event."
    },
    {
        "word": "narrator",
        "partOfSpeech": "n.",
        "definition": "One who narrates anything."
    },
    {
        "word": "narrow-minded",
        "partOfSpeech": "adj.",
        "definition": "Characterized by illiberal views or sentiments."
    },
    {
        "word": "nasal",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the nose."
    },
    {
        "word": "natal",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to one's birth."
    },
    {
        "word": "nationality",
        "partOfSpeech": "n.",
        "definition": "A connection with a particular nation."
    },
    {
        "word": "naturally",
        "partOfSpeech": "adv.",
        "definition": "According to the usual order of things."
    },
    {
        "word": "nausea",
        "partOfSpeech": "n.",
        "definition": "An affection of the stomach producing dizziness and usually an impulse to vomit"
    },
    {
        "word": "nauseate",
        "partOfSpeech": "v.",
        "definition": "To cause to loathe."
    },
    {
        "word": "nauseous",
        "partOfSpeech": "adj.",
        "definition": "Loathsome."
    },
    {
        "word": "nautical",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to ships, seamen, or navigation."
    },
    {
        "word": "naval",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to ships."
    },
    {
        "word": "navel",
        "partOfSpeech": "n.",
        "definition": "The depression on the abdomen where the umbilical cord of the fetus was attached."
    },
    {
        "word": "navigable",
        "partOfSpeech": "adj.",
        "definition": "Capable of commercial navigation."
    },
    {
        "word": "navigate",
        "partOfSpeech": "v.",
        "definition": "To traverse by ship."
    },
    {
        "word": "nebula",
        "partOfSpeech": "n.",
        "definition": "A gaseous body of unorganized stellar substance."
    },
    {
        "word": "necessary",
        "partOfSpeech": "adj.",
        "definition": "Indispensably requisite or absolutely needed to accomplish a desired result."
    },
    {
        "word": "necessitate",
        "partOfSpeech": "v.",
        "definition": "To render indispensable."
    },
    {
        "word": "necessity",
        "partOfSpeech": "n.",
        "definition": "That which is indispensably requisite to an end desired."
    },
    {
        "word": "necrology",
        "partOfSpeech": "n.",
        "definition": "A list of persons who have died in a certain place or time."
    },
    {
        "word": "necromancer",
        "partOfSpeech": "n.",
        "definition": "One who practices the art of foretelling the future by means of communication with the dead."
    },
    {
        "word": "necropolis",
        "partOfSpeech": "n.",
        "definition": "A city of the dead."
    },
    {
        "word": "necrosis",
        "partOfSpeech": "n.",
        "definition": "the death of part of the body."
    },
    {
        "word": "nectar",
        "partOfSpeech": "n.",
        "definition": "Any especially sweet and delicious drink."
    },
    {
        "word": "nectarine",
        "partOfSpeech": "n.",
        "definition": "A variety of the peach."
    },
    {
        "word": "needlework",
        "partOfSpeech": "n.",
        "definition": "Embroidery."
    },
    {
        "word": "needy",
        "partOfSpeech": "adj.",
        "definition": "Being in need, want, or poverty."
    },
    {
        "word": "nefarious",
        "partOfSpeech": "adj.",
        "definition": "Wicked in the extreme."
    },
    {
        "word": "negate",
        "partOfSpeech": "v.",
        "definition": "To deny."
    },
    {
        "word": "negation",
        "partOfSpeech": "n.",
        "definition": "The act of denying or of asserting the falsity of a proposition."
    },
    {
        "word": "neglectful",
        "partOfSpeech": "adj.",
        "definition": "Exhibiting or indicating omission."
    },
    {
        "word": "negligee",
        "partOfSpeech": "n.",
        "definition": "A loose gown worn by women."
    },
    {
        "word": "negligence",
        "partOfSpeech": "n.",
        "definition": "Omission of that which ought to be done."
    },
    {
        "word": "negligent",
        "partOfSpeech": "adj.",
        "definition": "Apt to omit what ought to be done."
    },
    {
        "word": "negligible",
        "partOfSpeech": "adj.",
        "definition": "Transferable by assignment, endorsement, or delivery."
    },
    {
        "word": "negotiable",
        "partOfSpeech": "v.",
        "definition": "To bargain with others for an agreement, as for a treaty or transfer of property."
    },
    {
        "word": "Nemesis",
        "partOfSpeech": "n.",
        "definition": "A goddess; divinity of chastisement and vengeance."
    },
    {
        "word": "neocracy",
        "partOfSpeech": "n.",
        "definition": "Government administered by new or untried persons."
    },
    {
        "word": "neo-Darwinsim",
        "partOfSpeech": "n.",
        "definition": "Darwinism as modified and extended by more recent students."
    },
    {
        "word": "neo-Latin",
        "partOfSpeech": "n.",
        "definition": "Modernized Latin."
    },
    {
        "word": "neopaganism",
        "partOfSpeech": "n.",
        "definition": "A new or revived paganism."
    },
    {
        "word": "Neolithic",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the later stone age."
    },
    {
        "word": "neology",
        "partOfSpeech": "n.",
        "definition": "The coining or using of new words or new meanings of words."
    },
    {
        "word": "neophyte",
        "partOfSpeech": "adj.",
        "definition": "Having the character of a beginner."
    },
    {
        "word": "nestle",
        "partOfSpeech": "v.",
        "definition": "To adjust cozily in snug quarters."
    },
    {
        "word": "nestling",
        "partOfSpeech": "adj.",
        "definition": "Recently hatched."
    },
    {
        "word": "nettle",
        "partOfSpeech": "v.",
        "definition": "To excite sensations of uneasiness or displeasure in."
    },
    {
        "word": "network",
        "partOfSpeech": "n.",
        "definition": "Anything that presents a system of cross- lines."
    },
    {
        "word": "neural",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the nerves or nervous system."
    },
    {
        "word": "neurology",
        "partOfSpeech": "n.",
        "definition": "The science of the nervous system."
    },
    {
        "word": "neuter",
        "partOfSpeech": "adj.",
        "definition": "Neither masculine nor feminine."
    },
    {
        "word": "neutral",
        "partOfSpeech": "adj.",
        "definition": "Belonging to or under control of neither of two contestants."
    },
    {
        "word": "nevertheless",
        "partOfSpeech": "conj.",
        "definition": "Notwithstanding."
    },
    {
        "word": "Newtonian",
        "partOfSpeech": "adj.",
        "definition": "Of or pertaining to Sir Isaac Newton, the English philosopher."
    },
    {
        "word": "niggardly",
        "partOfSpeech": "adj.",
        "definition": "Stingy. (no longer acceptable to use)"
    },
    {
        "word": "nihilist",
        "partOfSpeech": "n.",
        "definition": "An advocate of the doctrine that nothing either exists or can be known."
    },
    {
        "word": "nil",
        "partOfSpeech": "n.",
        "definition": "Nothing"
    },
    {
        "word": "nimble",
        "partOfSpeech": "adj.",
        "definition": "Light and quick in motion or action."
    },
    {
        "word": "nit",
        "partOfSpeech": "n.",
        "definition": "The egg of a louse or some other insect."
    },
    {
        "word": "nocturnal",
        "partOfSpeech": "adj.",
        "definition": "Of or pertaining to the night."
    },
    {
        "word": "noiseless",
        "partOfSpeech": "adj.",
        "definition": "Silent."
    },
    {
        "word": "noisome",
        "partOfSpeech": "adj.",
        "definition": "Very offensive, particularly to the sense of smell."
    },
    {
        "word": "noisy",
        "partOfSpeech": "adj.",
        "definition": "Clamorous."
    },
    {
        "word": "nomad",
        "partOfSpeech": "adj.",
        "definition": "Having no fixed abode."
    },
    {
        "word": "nomic",
        "partOfSpeech": "adj.",
        "definition": "Usual or customary."
    },
    {
        "word": "nominal",
        "partOfSpeech": "adj.",
        "definition": "Trivial."
    },
    {
        "word": "nominate",
        "partOfSpeech": "v.",
        "definition": "To designate as a candidate for any office."
    },
    {
        "word": "nomination",
        "partOfSpeech": "n.",
        "definition": "The act or ceremony of naming a man or woman for office."
    },
    {
        "word": "nominee",
        "partOfSpeech": "n.",
        "definition": "One who receives a nomination."
    },
    {
        "word": "non-existent",
        "partOfSpeech": "n.",
        "definition": "That which does not exist."
    },
    {
        "word": "non-resident",
        "partOfSpeech": "adj.",
        "definition": "Not residing within a given jurisdiction."
    },
    {
        "word": "nonchalance",
        "partOfSpeech": "n.",
        "definition": "A state of mind indicating lack of interest."
    },
    {
        "word": "non-combatant",
        "partOfSpeech": "n.",
        "definition": "One attached to the army or navy, but having duties other than that of fighting."
    },
    {
        "word": "nondescript",
        "partOfSpeech": "adj.",
        "definition": "Indescribable."
    },
    {
        "word": "nonentity",
        "partOfSpeech": "n.",
        "definition": "A person or thing of little or no account."
    },
    {
        "word": "nonpareil",
        "partOfSpeech": "n.",
        "definition": "One who or that which is of unequaled excellence."
    },
    {
        "word": "norm",
        "partOfSpeech": "n.",
        "definition": "A model."
    },
    {
        "word": "normalcy",
        "partOfSpeech": "n.",
        "definition": "The state of being normal."
    },
    {
        "word": "Norman",
        "partOfSpeech": "adj.",
        "definition": "Of or peculiar to Normandy, in northern France."
    },
    {
        "word": "nostrum",
        "partOfSpeech": "n.",
        "definition": "Any scheme or recipe of a charlatan character."
    },
    {
        "word": "noticeable",
        "partOfSpeech": "adj.",
        "definition": "Perceptible."
    },
    {
        "word": "notorious",
        "partOfSpeech": "adj.",
        "definition": "Unfavorably known to the general public."
    },
    {
        "word": "novellette",
        "partOfSpeech": "n.",
        "definition": "A short novel."
    },
    {
        "word": "novice",
        "partOfSpeech": "n.",
        "definition": "A beginner in any business or occupation."
    },
    {
        "word": "nowadays",
        "partOfSpeech": "adv.",
        "definition": "In the present time or age."
    },
    {
        "word": "nowhere",
        "partOfSpeech": "adv.",
        "definition": "In no place or state."
    },
    {
        "word": "noxious",
        "partOfSpeech": "adj.",
        "definition": "Hurtful."
    },
    {
        "word": "nuance",
        "partOfSpeech": "n.",
        "definition": "A slight degree of difference in anything perceptible to the sense of the mind."
    },
    {
        "word": "nucleus",
        "partOfSpeech": "n.",
        "definition": "A central point or part about which matter is aggregated."
    },
    {
        "word": "nude",
        "partOfSpeech": "adj.",
        "definition": "Naked."
    },
    {
        "word": "nugatory",
        "partOfSpeech": "adj.",
        "definition": "Having no power or force."
    },
    {
        "word": "nuisance",
        "partOfSpeech": "n.",
        "definition": "That which annoys, vexes, or irritates."
    },
    {
        "word": "numeration",
        "partOfSpeech": "n.",
        "definition": "The act or art of reading or naming numbers."
    },
    {
        "word": "numerical",
        "partOfSpeech": "adj.",
        "definition": "Of or pertaining to number."
    },
    {
        "word": "nunnery",
        "partOfSpeech": "n.",
        "definition": "A convent for nuns."
    },
    {
        "word": "nuptial",
        "partOfSpeech": "adj.",
        "definition": "Of or pertaining to marriage, especially to the marriage ceremony."
    },
    {
        "word": "nurture",
        "partOfSpeech": "n.",
        "definition": "The process of fostering or promoting growth."
    },
    {
        "word": "nutriment",
        "partOfSpeech": "n.",
        "definition": "That which nourishes."
    },
    {
        "word": "nutritive",
        "partOfSpeech": "adj.",
        "definition": "Having nutritious properties."
    },
    {
        "word": "oaken",
        "partOfSpeech": "adj.",
        "definition": "Made of or from oak."
    },
    {
        "word": "oakum",
        "partOfSpeech": "n.",
        "definition": "Hemp-fiber obtained by untwisting and picking out loosely the yarns of old hemp rope."
    },
    {
        "word": "obdurate",
        "partOfSpeech": "adj.",
        "definition": "Impassive to feelings of humanity or pity."
    },
    {
        "word": "obelisk",
        "partOfSpeech": "n.",
        "definition": "A square shaft with pyramidal top, usually monumental or commemorative."
    },
    {
        "word": "obese",
        "partOfSpeech": "adj.",
        "definition": "Exceedingly fat."
    },
    {
        "word": "obesity",
        "partOfSpeech": "n.",
        "definition": "Excessive fatness."
    },
    {
        "word": "obituary",
        "partOfSpeech": "adj.",
        "definition": "A published notice of a death."
    },
    {
        "word": "objective",
        "partOfSpeech": "adj.",
        "definition": "Grasping and representing facts as they are."
    },
    {
        "word": "objector",
        "partOfSpeech": "n.",
        "definition": "One who objects, as to a proposition, measure, or ruling."
    },
    {
        "word": "obligate",
        "partOfSpeech": "v.",
        "definition": "To hold to the fulfillment of duty."
    },
    {
        "word": "obligatory",
        "partOfSpeech": "adj.",
        "definition": "Binding in law or conscience."
    },
    {
        "word": "oblique",
        "partOfSpeech": "adj.",
        "definition": "Slanting; said of lines."
    },
    {
        "word": "obliterate",
        "partOfSpeech": "v.",
        "definition": "To cause to disappear."
    },
    {
        "word": "oblivion",
        "partOfSpeech": "n.",
        "definition": "The state of having passed out of the memory or of being utterly forgotten."
    },
    {
        "word": "oblong",
        "partOfSpeech": "adj.",
        "definition": "Longer than broad: applied most commonly to rectangular objects considerably elongated"
    },
    {
        "word": "obnoxious",
        "partOfSpeech": "adj.",
        "definition": "Detestable."
    },
    {
        "word": "obsequies",
        "partOfSpeech": "n.",
        "definition": "Funeral rites."
    },
    {
        "word": "obsequious",
        "partOfSpeech": "adj.",
        "definition": "Showing a servile readiness to fall in with the wishes or will of another."
    },
    {
        "word": "observance",
        "partOfSpeech": "n.",
        "definition": "A traditional form or customary act."
    },
    {
        "word": "observant",
        "partOfSpeech": "adj.",
        "definition": "Quick to notice."
    },
    {
        "word": "observatory",
        "partOfSpeech": "n.",
        "definition": "A building designed for systematic astr onomical observations."
    },
    {
        "word": "obsolescence",
        "partOfSpeech": "n.",
        "definition": "The condition or process of gradually falling into disuse."
    },
    {
        "word": "obsolescent",
        "partOfSpeech": "adj.",
        "definition": "Passing out of use, as a word."
    },
    {
        "word": "obsolete",
        "partOfSpeech": "adj.",
        "definition": "No longer practiced or accepted."
    },
    {
        "word": "obstetrician",
        "partOfSpeech": "n.",
        "definition": "A practitioner of midwifery."
    },
    {
        "word": "obstetrics",
        "partOfSpeech": "n.",
        "definition": "The branch of medical science concerned with the treatment and care of women during pregnancy."
    },
    {
        "word": "obstinacy",
        "partOfSpeech": "n.",
        "definition": "Stubborn adherence to opinion, arising from conceit or the desire to have one's own way."
    },
    {
        "word": "obstreperous",
        "partOfSpeech": "adj.",
        "definition": "Boisterous."
    },
    {
        "word": "obstruct",
        "partOfSpeech": "v.",
        "definition": "To fill with impediments so as to prevent passage, either wholly or in part."
    },
    {
        "word": "obstruction",
        "partOfSpeech": "n.",
        "definition": "Hindrance."
    },
    {
        "word": "obtrude",
        "partOfSpeech": "v.",
        "definition": "To be pushed or to push oneself into undue prominence."
    },
    {
        "word": "obtrusive",
        "partOfSpeech": "adj.",
        "definition": "Tending to be pushed or to push oneself into undue prominence."
    },
    {
        "word": "obvert",
        "partOfSpeech": "v.",
        "definition": "To turn the front or principal side of (a thing) toward any person or object."
    },
    {
        "word": "obviate",
        "partOfSpeech": "v.",
        "definition": "To clear away or provide for, as an objection or difficulty."
    },
    {
        "word": "occasion",
        "partOfSpeech": "n.",
        "definition": "An important event or celebration."
    },
    {
        "word": "Occident",
        "partOfSpeech": "n.",
        "definition": "The countries lying west of Asia and the Turkish dominions."
    },
    {
        "word": "occlude",
        "partOfSpeech": "v.",
        "definition": "To absorb, as a gas by a metal."
    },
    {
        "word": "occult",
        "partOfSpeech": "adj.",
        "definition": "Existing but not immediately perceptible."
    },
    {
        "word": "occupant",
        "partOfSpeech": "n.",
        "definition": "A tenant in possession of property, as distinguished from the actual owner."
    },
    {
        "word": "occurrence",
        "partOfSpeech": "n.",
        "definition": "A happening."
    },
    {
        "word": "octagon",
        "partOfSpeech": "n.",
        "definition": "A figure with eight sides and eight angles."
    },
    {
        "word": "octave",
        "partOfSpeech": "n.",
        "definition": "A note at this interval above or below any other, considered in relation to that other."
    },
    {
        "word": "octavo",
        "partOfSpeech": "n.",
        "definition": "A book, or collection of paper in which the sheets are so folded as to make eight leaves."
    },
    {
        "word": "octogenarian",
        "partOfSpeech": "adj.",
        "definition": "A person of between eighty and ninety years."
    },
    {
        "word": "ocular",
        "partOfSpeech": "adj.",
        "definition": "Of or pertaining to the eye."
    },
    {
        "word": "oculist",
        "partOfSpeech": "n.",
        "definition": "One versed or skilled in treating diseases of the eye."
    },
    {
        "word": "oddity",
        "partOfSpeech": "n.",
        "definition": "An eccentricity."
    },
    {
        "word": "ode",
        "partOfSpeech": "n.",
        "definition": "The form of lyric poetry anciently intended to be sung."
    },
    {
        "word": "odious",
        "partOfSpeech": "adj.",
        "definition": "Hateful."
    },
    {
        "word": "odium",
        "partOfSpeech": "n.",
        "definition": "A feeling of extreme repugnance, or of dislike and disgust."
    },
    {
        "word": "odoriferous",
        "partOfSpeech": "adj.",
        "definition": "Having or diffusing an odor or scent, especially an agreeable one."
    },
    {
        "word": "odorous",
        "partOfSpeech": "adj.",
        "definition": "Having an odor, especially a fragrant one."
    },
    {
        "word": "off",
        "partOfSpeech": "adj.",
        "definition": "Farther or more distant."
    },
    {
        "word": "offhand",
        "partOfSpeech": "adv.",
        "definition": "Without preparation."
    },
    {
        "word": "officiate",
        "partOfSpeech": "v.",
        "definition": "To act as an officer or leader."
    },
    {
        "word": "officious",
        "partOfSpeech": "adj.",
        "definition": "Intermeddling with what is not one's concern."
    },
    {
        "word": "offshoot",
        "partOfSpeech": "n.",
        "definition": "Something that branches off from the parent stock."
    },
    {
        "word": "ogre",
        "partOfSpeech": "n.",
        "definition": "A demon or monster that was supposed to devour human beings."
    },
    {
        "word": "ointment",
        "partOfSpeech": "n.",
        "definition": "A fatty preparation with a butter-like consistency in which a medicinal substance exists."
    },
    {
        "word": "olfactory",
        "partOfSpeech": "adj.",
        "definition": "of or pertaining to the sense of smell."
    },
    {
        "word": "olive-branch",
        "partOfSpeech": "n.",
        "definition": "A branch of the olive-tree, as an emblem of peace."
    },
    {
        "word": "ominous",
        "partOfSpeech": "adj.",
        "definition": "Portentous."
    },
    {
        "word": "omission",
        "partOfSpeech": "n.",
        "definition": "Exclusion."
    },
    {
        "word": "omnipotence",
        "partOfSpeech": "n.",
        "definition": "Unlimited and universal power."
    },
    {
        "word": "Omnipotent",
        "partOfSpeech": "adj.",
        "definition": "Possessed of unlimited and universal power."
    },
    {
        "word": "omniscience",
        "partOfSpeech": "n.",
        "definition": "Unlimited or infinite knowledge."
    },
    {
        "word": "omniscient",
        "partOfSpeech": "adj.",
        "definition": "Characterized by unlimited or infinite knowledge."
    },
    {
        "word": "omnivorous",
        "partOfSpeech": "adj.",
        "definition": "Eating or living upon food of all kinds indiscriminately."
    },
    {
        "word": "onerous",
        "partOfSpeech": "adj.",
        "definition": "Burdensome or oppressive."
    },
    {
        "word": "onrush",
        "partOfSpeech": "n.",
        "definition": "Onset."
    },
    {
        "word": "onset",
        "partOfSpeech": "n.",
        "definition": "An assault, especially of troops, upon an enemy or fortification."
    },
    {
        "word": "onslaught",
        "partOfSpeech": "n.",
        "definition": "A violent onset."
    },
    {
        "word": "onus",
        "partOfSpeech": "n.",
        "definition": "A burden or responsibility."
    },
    {
        "word": "opalescence",
        "partOfSpeech": "n.",
        "definition": "The property of combined refraction and reflection of light, resulting in smoky tints."
    },
    {
        "word": "opaque",
        "partOfSpeech": "adj.",
        "definition": "Impervious to light."
    },
    {
        "word": "operate",
        "partOfSpeech": "v.",
        "definition": "To put in action and supervise the working of."
    },
    {
        "word": "operative",
        "partOfSpeech": "adj.",
        "definition": "Active."
    },
    {
        "word": "operator",
        "partOfSpeech": "n.",
        "definition": "One who works with or controls some machine or scientific apparatus."
    },
    {
        "word": "operetta",
        "partOfSpeech": "n.",
        "definition": "A humorous play in dialogue and music, of more than one act."
    },
    {
        "word": "opinion",
        "partOfSpeech": "n.",
        "definition": "A conclusion or judgment held with confidence, but falling short of positive knowledge."
    },
    {
        "word": "opponent",
        "partOfSpeech": "n.",
        "definition": "One who supports the opposite side in a debate, discussion, struggle, or sport."
    },
    {
        "word": "opportune",
        "partOfSpeech": "adj.",
        "definition": "Especially fit as occurring, said, or done at the right moment."
    },
    {
        "word": "opportunist",
        "partOfSpeech": "n.",
        "definition": "One who takes advantage of circumstances to gain his ends."
    },
    {
        "word": "opportunity",
        "partOfSpeech": "n.",
        "definition": "Favorable or advantageous chance or opening."
    },
    {
        "word": "opposite",
        "partOfSpeech": "adj.",
        "definition": "Radically different or contrary in action or movement."
    },
    {
        "word": "opprobrium",
        "partOfSpeech": "n.",
        "definition": "The state of being scornfully reproached or accused of evil."
    },
    {
        "word": "optic",
        "partOfSpeech": "n.",
        "definition": "Pertaining to the eye or vision."
    },
    {
        "word": "optician",
        "partOfSpeech": "n.",
        "definition": "One who makes or deals in optical instruments or eye-glasses."
    },
    {
        "word": "optics",
        "partOfSpeech": "n.",
        "definition": "The science that treats of light and vision, and all that is connected with sight."
    },
    {
        "word": "optimism",
        "partOfSpeech": "n.",
        "definition": "The view that everything in nature and the history of mankind is ordered for the best."
    },
    {
        "word": "option",
        "partOfSpeech": "n.",
        "definition": "The right, power, or liberty of choosing."
    },
    {
        "word": "optometry",
        "partOfSpeech": "n.",
        "definition": "Measurement of the powers of vision."
    },
    {
        "word": "opulence",
        "partOfSpeech": "n.",
        "definition": "Affluence."
    },
    {
        "word": "opulent",
        "partOfSpeech": "adj.",
        "definition": "Wealthy."
    },
    {
        "word": "oral",
        "partOfSpeech": "adj.",
        "definition": "Uttered through the mouth."
    },
    {
        "word": "orate",
        "partOfSpeech": "v.",
        "definition": "To deliver an elaborate or formal public speech."
    },
    {
        "word": "oration",
        "partOfSpeech": "n.",
        "definition": "An elaborate or formal public speech."
    },
    {
        "word": "orator",
        "partOfSpeech": "n.",
        "definition": "One who delivers an elaborate or formal speech."
    },
    {
        "word": "oratorio",
        "partOfSpeech": "n.",
        "definition": "A composition for solo voices, chorus, and orchestra, generally taken from the Scriptures."
    },
    {
        "word": "oratory",
        "partOfSpeech": "n.",
        "definition": "The art of public speaking."
    },
    {
        "word": "ordeal",
        "partOfSpeech": "n.",
        "definition": "Anything that severely tests courage, strength, patience, conscience, etc."
    },
    {
        "word": "ordinal",
        "partOfSpeech": "n.",
        "definition": "That form of the numeral that shows the order of anything in a series, as first, second, third."
    },
    {
        "word": "ordination",
        "partOfSpeech": "n.",
        "definition": "A consecration to the ministry."
    },
    {
        "word": "ordnance",
        "partOfSpeech": "n.",
        "definition": "A general name for all kinds of weapons and their appliances used in war."
    },
    {
        "word": "orgies",
        "partOfSpeech": "n.",
        "definition": "Wild or wanton revelry."
    },
    {
        "word": "origin",
        "partOfSpeech": "n.",
        "definition": "The beginning of that which becomes or is made to be."
    },
    {
        "word": "original",
        "partOfSpeech": "adj.",
        "definition": "Not copied nor produced by imitation."
    },
    {
        "word": "originate",
        "partOfSpeech": "v.",
        "definition": "To cause or constitute the beginning or first stage of the existence of."
    },
    {
        "word": "ornate",
        "partOfSpeech": "adj.",
        "definition": "Ornamented to a marked degree."
    },
    {
        "word": "orthodox",
        "partOfSpeech": "adj.",
        "definition": "Holding the commonly accepted faith."
    },
    {
        "word": "orthodoxy",
        "partOfSpeech": "n.",
        "definition": "Acceptance of the common faith."
    },
    {
        "word": "orthogonal",
        "partOfSpeech": "adj.",
        "definition": "Having or determined by right angles."
    },
    {
        "word": "orthopedic",
        "partOfSpeech": "adj.",
        "definition": "Relating to the correcting or preventing of deformity"
    },
    {
        "word": "orthopedist",
        "partOfSpeech": "n.",
        "definition": "One who practices the correcting or preventing of deformity"
    },
    {
        "word": "oscillate",
        "partOfSpeech": "v.",
        "definition": "To swing back and forth."
    },
    {
        "word": "osculate",
        "partOfSpeech": "v.",
        "definition": "To kiss."
    },
    {
        "word": "ossify",
        "partOfSpeech": "v.",
        "definition": "to convert into bone."
    },
    {
        "word": "ostentation",
        "partOfSpeech": "n.",
        "definition": "A display dictated by vanity and intended to invite applause or flattery."
    },
    {
        "word": "ostracism",
        "partOfSpeech": "n.",
        "definition": "Exclusion from intercourse or favor, as in society or politics."
    },
    {
        "word": "ostracize",
        "partOfSpeech": "v.",
        "definition": "To exclude from public or private favor."
    },
    {
        "word": "ought",
        "partOfSpeech": "v.",
        "definition": "To be under moral obligation to be or do."
    },
    {
        "word": "oust",
        "partOfSpeech": "v.",
        "definition": "To eject."
    },
    {
        "word": "out-and-out",
        "partOfSpeech": "adv.",
        "definition": "Genuinely."
    },
    {
        "word": "outbreak",
        "partOfSpeech": "n.",
        "definition": "A sudden and violent breaking forth, as of something that has been pent up or restrained."
    },
    {
        "word": "outburst",
        "partOfSpeech": "n.",
        "definition": "A violent issue, especially of passion in an individual."
    },
    {
        "word": "outcast",
        "partOfSpeech": "n.",
        "definition": "One rejected and despised, especially socially."
    },
    {
        "word": "outcry",
        "partOfSpeech": "n.",
        "definition": "A vehement or loud cry or clamor."
    },
    {
        "word": "outdo",
        "partOfSpeech": "v.",
        "definition": "To surpass."
    },
    {
        "word": "outlandish",
        "partOfSpeech": "adj.",
        "definition": "Of barbarous, uncouth, and unfamiliar aspect or action."
    },
    {
        "word": "outlast",
        "partOfSpeech": "v.",
        "definition": "To last longer than."
    },
    {
        "word": "outlaw",
        "partOfSpeech": "n.",
        "definition": "A habitual lawbreaker."
    },
    {
        "word": "outlive",
        "partOfSpeech": "v.",
        "definition": "To continue to exist after."
    },
    {
        "word": "out-of-the-way",
        "partOfSpeech": "adj.",
        "definition": "Remotely situated."
    },
    {
        "word": "outpost",
        "partOfSpeech": "n.",
        "definition": "A detachment of troops stationed at a distance from the main body to guard against surprise."
    },
    {
        "word": "outrage",
        "partOfSpeech": "n.",
        "definition": "A gross infringement of morality or decency."
    },
    {
        "word": "outrageous",
        "partOfSpeech": "adj.",
        "definition": "Shocking in conduct."
    },
    {
        "word": "outreach",
        "partOfSpeech": "v.",
        "definition": "To reach or go beyond."
    },
    {
        "word": "outride",
        "partOfSpeech": "v.",
        "definition": "To ride faster than."
    },
    {
        "word": "outrigger",
        "partOfSpeech": "n.",
        "definition": "A part built or arranged to project beyond a natural outline for support."
    },
    {
        "word": "outright",
        "partOfSpeech": "adv.",
        "definition": "Entirely."
    },
    {
        "word": "outskirt",
        "partOfSpeech": "n.",
        "definition": "A border region."
    },
    {
        "word": "outstretch",
        "partOfSpeech": "v.",
        "definition": "To extend."
    },
    {
        "word": "outstrip",
        "partOfSpeech": "v.",
        "definition": "To go beyond."
    },
    {
        "word": "outweigh",
        "partOfSpeech": "v.",
        "definition": "To surpass in importance or excellence."
    },
    {
        "word": "overdo",
        "partOfSpeech": "v.",
        "definition": "To overtax the strength of."
    },
    {
        "word": "overdose",
        "partOfSpeech": "n.",
        "definition": "An excessive dose, usually so large a dose of a medicine that its effect is toxic."
    },
    {
        "word": "overeat",
        "partOfSpeech": "v.",
        "definition": "To eat to excess."
    },
    {
        "word": "overhang",
        "partOfSpeech": "n.",
        "definition": "A portion of a structure which projects or hangs over."
    },
    {
        "word": "overleap",
        "partOfSpeech": "v.",
        "definition": "To leap beyond."
    },
    {
        "word": "overlord",
        "partOfSpeech": "n.",
        "definition": "One who holds supremacy over another."
    },
    {
        "word": "overpass",
        "partOfSpeech": "v.",
        "definition": "To pass across or over, as a river."
    },
    {
        "word": "overpay",
        "partOfSpeech": "v.",
        "definition": "To pay or reward in excess."
    },
    {
        "word": "overpower",
        "partOfSpeech": "v.",
        "definition": "To gain supremacy or victory over by superior power."
    },
    {
        "word": "overproduction",
        "partOfSpeech": "n.",
        "definition": "Excessive production."
    },
    {
        "word": "overreach",
        "partOfSpeech": "v.",
        "definition": "To stretch out too far."
    },
    {
        "word": "overrun",
        "partOfSpeech": "v.",
        "definition": "To infest or ravage."
    },
    {
        "word": "oversee",
        "partOfSpeech": "v.",
        "definition": "To superintend."
    },
    {
        "word": "overseer",
        "partOfSpeech": "n.",
        "definition": "A supervisor."
    },
    {
        "word": "overshadow",
        "partOfSpeech": "v.",
        "definition": "To cast into the shade or render insignificant by comparison."
    },
    {
        "word": "overstride",
        "partOfSpeech": "v.",
        "definition": "To step beyond."
    },
    {
        "word": "overthrow",
        "partOfSpeech": "v.",
        "definition": "To vanquish an established ruler or government."
    },
    {
        "word": "overtone",
        "partOfSpeech": "n.",
        "definition": "A harmonic."
    },
    {
        "word": "overture",
        "partOfSpeech": "n.",
        "definition": "An instrumental prelude to an opera, oratorio, or ballet."
    },
    {
        "word": "overweight",
        "partOfSpeech": "n.",
        "definition": "Preponderance."
    },
    {
        "word": "pacify",
        "partOfSpeech": "v.",
        "definition": "To bring into a peaceful state."
    },
    {
        "word": "packet",
        "partOfSpeech": "n.",
        "definition": "A bundle, as of letters."
    },
    {
        "word": "pact",
        "partOfSpeech": "n.",
        "definition": "A covenant."
    },
    {
        "word": "pagan",
        "partOfSpeech": "n.",
        "definition": "A worshiper of false gods."
    },
    {
        "word": "pageant",
        "partOfSpeech": "n.",
        "definition": "A dramatic representation, especially a spectacular one."
    },
    {
        "word": "palate",
        "partOfSpeech": "n.",
        "definition": "The roof of the mouth."
    },
    {
        "word": "palatial",
        "partOfSpeech": "adj.",
        "definition": "Magnificent."
    },
    {
        "word": "paleontology",
        "partOfSpeech": "n.",
        "definition": "The branch of biology that treats of ancient life and fossil organisms."
    },
    {
        "word": "palette",
        "partOfSpeech": "n.",
        "definition": "A thin tablet, with a hole for the thumb, upon which artists lay their colors for painting."
    },
    {
        "word": "palinode",
        "partOfSpeech": "n.",
        "definition": "A retraction."
    },
    {
        "word": "pall",
        "partOfSpeech": "v.",
        "definition": "To make dull by satiety."
    },
    {
        "word": "palliate",
        "partOfSpeech": "v.",
        "definition": "To cause to appear less guilty."
    },
    {
        "word": "pallid",
        "partOfSpeech": "adj.",
        "definition": "Of a pale or wan appearance."
    },
    {
        "word": "palpable",
        "partOfSpeech": "n.",
        "definition": "perceptible by feeling or touch."
    },
    {
        "word": "palsy",
        "partOfSpeech": "n.",
        "definition": "Paralysis."
    },
    {
        "word": "paly",
        "partOfSpeech": "adj.",
        "definition": "Lacking color or brilliancy."
    },
    {
        "word": "pamphlet",
        "partOfSpeech": "n.",
        "definition": "A brief treatise or essay, usually on a subject of current interest."
    },
    {
        "word": "pamphleteer",
        "partOfSpeech": "v.",
        "definition": "To compose or issue pamphlets, especially controversial ones."
    },
    {
        "word": "panacea",
        "partOfSpeech": "n.",
        "definition": "A remedy or medicine proposed for or professing to cure all diseases."
    },
    {
        "word": "Pan-American",
        "partOfSpeech": "adj.",
        "definition": "Including or pertaining to the whole of America, both North and South."
    },
    {
        "word": "pandemic",
        "partOfSpeech": "adj.",
        "definition": "Affecting a whole people or all classes, as a disease."
    },
    {
        "word": "pandemonium",
        "partOfSpeech": "n.",
        "definition": "A fiendish or riotous uproar."
    },
    {
        "word": "panegyric",
        "partOfSpeech": "n.",
        "definition": "A formal and elaborate eulogy, written or spoken, of a person or of an act."
    },
    {
        "word": "panel",
        "partOfSpeech": "n.",
        "definition": "A rectangular piece set in or as in a frame."
    },
    {
        "word": "panic",
        "partOfSpeech": "n.",
        "definition": "A sudden, unreasonable, overpowering fear."
    },
    {
        "word": "panoply",
        "partOfSpeech": "n.",
        "definition": "A full set of armor."
    },
    {
        "word": "panorama",
        "partOfSpeech": "n.",
        "definition": "A series of large pictures representing a continuous scene."
    },
    {
        "word": "pantheism",
        "partOfSpeech": "n.",
        "definition": "The worship of nature for itself or its beauty."
    },
    {
        "word": "Pantheon",
        "partOfSpeech": "n.",
        "definition": "A circular temple at Rome with a fine Corinthian portico and a great domed roof."
    },
    {
        "word": "pantomime",
        "partOfSpeech": "n.",
        "definition": "Sign-language."
    },
    {
        "word": "pantoscope",
        "partOfSpeech": "n.",
        "definition": "A very wide-angled photographic lens."
    },
    {
        "word": "papacy",
        "partOfSpeech": "n.",
        "definition": "The official head of the Roman Catholic Church."
    },
    {
        "word": "papyrus",
        "partOfSpeech": "n.",
        "definition": "The writing-paper of the ancient Egyptians, and later of the Romans."
    },
    {
        "word": "parable",
        "partOfSpeech": "n.",
        "definition": "A brief narrative founded on real scenes or events usually with a moral."
    },
    {
        "word": "paradox",
        "partOfSpeech": "n.",
        "definition": "A statement or doctrine seemingly in contradiction to the received belief."
    },
    {
        "word": "paragon",
        "partOfSpeech": "n.",
        "definition": "A model of excellence."
    },
    {
        "word": "parallel",
        "partOfSpeech": "v.",
        "definition": "To cause to correspond or lie in the same direction and equidistant in all parts."
    },
    {
        "word": "parallelism",
        "partOfSpeech": "n.",
        "definition": "Essential likeness."
    },
    {
        "word": "paralysis",
        "partOfSpeech": "n.",
        "definition": "Loss of the power of contractility in the voluntary or involuntary muscles."
    },
    {
        "word": "paralyze",
        "partOfSpeech": "v.",
        "definition": "To deprive of the power to act."
    },
    {
        "word": "paramount",
        "partOfSpeech": "adj.",
        "definition": "Supreme in authority."
    },
    {
        "word": "paramour",
        "partOfSpeech": "n.",
        "definition": "One who is unlawfully and immorally a lover or a mistress."
    },
    {
        "word": "paraphernalia",
        "partOfSpeech": "n.",
        "definition": "Miscellaneous articles of equipment or adornment."
    },
    {
        "word": "paraphrase",
        "partOfSpeech": "v.",
        "definition": "Translate freely."
    },
    {
        "word": "pare",
        "partOfSpeech": "v.",
        "definition": "To cut, shave, or remove (the outside) from anything."
    },
    {
        "word": "parentage",
        "partOfSpeech": "n.",
        "definition": "The relation of parent to child, of the producer to the produced, or of cause to effect."
    },
    {
        "word": "Pariah",
        "partOfSpeech": "n.",
        "definition": "A member of a degraded class; a social outcast."
    },
    {
        "word": "parish",
        "partOfSpeech": "n.",
        "definition": "The ecclesiastical district in charge of a pastor."
    },
    {
        "word": "Parisian",
        "partOfSpeech": "adj.",
        "definition": "Of or pertaining to the city of Paris."
    },
    {
        "word": "parity",
        "partOfSpeech": "n.",
        "definition": "Equality, as of condition or rank."
    },
    {
        "word": "parlance",
        "partOfSpeech": "n.",
        "definition": "Mode of speech."
    },
    {
        "word": "parley",
        "partOfSpeech": "v.",
        "definition": "To converse in."
    },
    {
        "word": "parliament",
        "partOfSpeech": "n.",
        "definition": "A legislative body."
    },
    {
        "word": "parlor",
        "partOfSpeech": "n.",
        "definition": "A room for reception of callers or entertainment of guests."
    },
    {
        "word": "parody",
        "partOfSpeech": "v.",
        "definition": "To render ludicrous by imitating the language of."
    },
    {
        "word": "paronymous",
        "partOfSpeech": "adj.",
        "definition": "Derived from the same root or primitive word."
    },
    {
        "word": "paroxysm",
        "partOfSpeech": "n.",
        "definition": "A sudden outburst of any kind of activity."
    },
    {
        "word": "parricide",
        "partOfSpeech": "n.",
        "definition": "The murder of a parent."
    },
    {
        "word": "parse",
        "partOfSpeech": "v.",
        "definition": "To describe, as a sentence, by separating it into its elements and describing each word."
    },
    {
        "word": "parsimonious",
        "partOfSpeech": "adj.",
        "definition": "Unduly sparing in the use or expenditure of money."
    },
    {
        "word": "partible",
        "partOfSpeech": "adj.",
        "definition": "Separable."
    },
    {
        "word": "participant",
        "partOfSpeech": "n.",
        "definition": "One having a share or part."
    },
    {
        "word": "participate",
        "partOfSpeech": "v.",
        "definition": "To receive or have a part or share of."
    },
    {
        "word": "partition",
        "partOfSpeech": "n.",
        "definition": "That which separates anything into distinct parts."
    },
    {
        "word": "partisan",
        "partOfSpeech": "adj.",
        "definition": "Characterized by or exhibiting undue or unreasoning devotion to a party."
    },
    {
        "word": "passible",
        "partOfSpeech": "adj.",
        "definition": "Capable of feeling of suffering."
    },
    {
        "word": "passive",
        "partOfSpeech": "adj.",
        "definition": "Unresponsive."
    },
    {
        "word": "pastoral",
        "partOfSpeech": "adj.",
        "definition": "Having the spirit or sentiment of rural life."
    },
    {
        "word": "paternal",
        "partOfSpeech": "adj.",
        "definition": "Fatherly."
    },
    {
        "word": "paternity",
        "partOfSpeech": "n.",
        "definition": "Fatherhood."
    },
    {
        "word": "pathos",
        "partOfSpeech": "n.",
        "definition": "The quality in any form of representation that rouses emotion or sympathy."
    },
    {
        "word": "patriarch",
        "partOfSpeech": "n.",
        "definition": "The chief of a tribe or race who rules by paternal right."
    },
    {
        "word": "patrician",
        "partOfSpeech": "adj.",
        "definition": "Of senatorial or noble rank."
    },
    {
        "word": "patrimony",
        "partOfSpeech": "n.",
        "definition": "An inheritance from an ancestor, especially from one's father."
    },
    {
        "word": "patriotism",
        "partOfSpeech": "n.",
        "definition": "Love and devotion to one's country."
    },
    {
        "word": "patronize",
        "partOfSpeech": "v.",
        "definition": "To exercise an arrogant condescension toward."
    },
    {
        "word": "patronymic",
        "partOfSpeech": "adj.",
        "definition": "Formed after one's father's name."
    },
    {
        "word": "patter",
        "partOfSpeech": "v.",
        "definition": "To mumble something over and over."
    },
    {
        "word": "paucity",
        "partOfSpeech": "n.",
        "definition": "Fewness."
    },
    {
        "word": "pauper",
        "partOfSpeech": "n.",
        "definition": "One without means of support."
    },
    {
        "word": "pauperism",
        "partOfSpeech": "n.",
        "definition": "Dependence on charity."
    },
    {
        "word": "pavilion",
        "partOfSpeech": "n.",
        "definition": "An open structure for temporary shelter."
    },
    {
        "word": "payee",
        "partOfSpeech": "n.",
        "definition": "A person to whom money has been or is to be paid."
    },
    {
        "word": "peaceable",
        "partOfSpeech": "adj.",
        "definition": "Tranquil."
    },
    {
        "word": "peaceful",
        "partOfSpeech": "adj.",
        "definition": "Tranquil."
    },
    {
        "word": "peccable",
        "partOfSpeech": "adj.",
        "definition": "Capable of sinning."
    },
    {
        "word": "peccad illo",
        "partOfSpeech": "n.",
        "definition": "A small breach of propriety or principle."
    },
    {
        "word": "peccant",
        "partOfSpeech": "adj.",
        "definition": "Guilty."
    },
    {
        "word": "pectoral",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the breast or thorax."
    },
    {
        "word": "pecuniary",
        "partOfSpeech": "adj.",
        "definition": "Consisting of money."
    },
    {
        "word": "pedagogics",
        "partOfSpeech": "n.",
        "definition": "The science and art of teaching."
    },
    {
        "word": "pedagogue",
        "partOfSpeech": "n.",
        "definition": "A schoolmaster."
    },
    {
        "word": "pedagogy",
        "partOfSpeech": "n.",
        "definition": "The science and art of teaching"
    },
    {
        "word": "pedal",
        "partOfSpeech": "n.",
        "definition": "A lever for the foot usually applied only to musical instruments, cycles, and other machines."
    },
    {
        "word": "pedant",
        "partOfSpeech": "n.",
        "definition": "A scholar who makes needless and inopportune display of his learning."
    },
    {
        "word": "peddle",
        "partOfSpeech": "v.",
        "definition": "To go about with a small stock of goods to sell."
    },
    {
        "word": "pedestal",
        "partOfSpeech": "n.",
        "definition": "A base or support as for a column, statue, or vase."
    },
    {
        "word": "pedestrian",
        "partOfSpeech": "n.",
        "definition": "One who journeys on foot."
    },
    {
        "word": "pediatrics",
        "partOfSpeech": "n.",
        "definition": "The department of medical science that relates to the treatment of diseases of childhood."
    },
    {
        "word": "pedigree",
        "partOfSpeech": "n.",
        "definition": "One's line of ancestors."
    },
    {
        "word": "peddler",
        "partOfSpeech": "n.",
        "definition": "One who travels from house to house with an assortment of goods for retail."
    },
    {
        "word": "peerage",
        "partOfSpeech": "n.",
        "definition": "The nobility."
    },
    {
        "word": "peerless",
        "partOfSpeech": "adj.",
        "definition": "Of unequaled excellence or worth."
    },
    {
        "word": "peevish",
        "partOfSpeech": "adj.",
        "definition": "Petulant. (irritable)"
    },
    {
        "word": "pellucid",
        "partOfSpeech": "adj.",
        "definition": "Translucent."
    },
    {
        "word": "penalty",
        "partOfSpeech": "n.",
        "definition": "The consequences that follow the transgression of natural or divine law."
    },
    {
        "word": "penance",
        "partOfSpeech": "n.",
        "definition": "Punishment to which one voluntarily submits or subjects himself as an expression of penitence."
    },
    {
        "word": "penchant",
        "partOfSpeech": "n.",
        "definition": "A bias in favor of something."
    },
    {
        "word": "pendant",
        "partOfSpeech": "n.",
        "definition": "Anything that hangs from something else, either for ornament or for use."
    },
    {
        "word": "pendulous",
        "partOfSpeech": "adj.",
        "definition": "Hanging, especially so as to swing by an attached end or part."
    },
    {
        "word": "pendulum",
        "partOfSpeech": "n.",
        "definition": "A weight hung on a rod, serving by its oscillation to regulate the rate of a clock."
    },
    {
        "word": "penetrable",
        "partOfSpeech": "adj.",
        "definition": "That may be pierced by physical, moral, or intellectual force."
    },
    {
        "word": "penetrate",
        "partOfSpeech": "v.",
        "definition": "To enter or force a way into the interior parts of."
    },
    {
        "word": "penetration",
        "partOfSpeech": "n.",
        "definition": "Discernment."
    },
    {
        "word": "peninsular",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to a piece of land almost surrounded by water."
    },
    {
        "word": "penitence",
        "partOfSpeech": "n.",
        "definition": "Sorrow for sin with desire to amend and to atone."
    },
    {
        "word": "penitential",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to sorrow for sin with desire to amend and to atone."
    },
    {
        "word": "pennant",
        "partOfSpeech": "n.",
        "definition": "A small flag."
    },
    {
        "word": "pension",
        "partOfSpeech": "n.",
        "definition": "A periodical allowance to an individual on account of past service done by him/her."
    },
    {
        "word": "pentagram",
        "partOfSpeech": "n.",
        "definition": "A figure having five points or lobes."
    },
    {
        "word": "pentavalent",
        "partOfSpeech": "adj.",
        "definition": "Quinqeuvalent."
    },
    {
        "word": "pentad",
        "partOfSpeech": "n.",
        "definition": "The number five."
    },
    {
        "word": "pentagon",
        "partOfSpeech": "n.",
        "definition": "A figure, especially, with five angles and five sides."
    },
    {
        "word": "pentahedron",
        "partOfSpeech": "n.",
        "definition": "A solid bounded by five plane faces."
    },
    {
        "word": "pentameter",
        "partOfSpeech": "n.",
        "definition": "In prosody, a line of verse containing five units or feet."
    },
    {
        "word": "pentathlon",
        "partOfSpeech": "n.",
        "definition": "The contest of five associated exercises in the great games and the same contestants."
    },
    {
        "word": "penultimate",
        "partOfSpeech": "adj.",
        "definition": "A syllable or member of a series that is last but one."
    },
    {
        "word": "penurious",
        "partOfSpeech": "adj.",
        "definition": "Excessively sparing in the use of money."
    },
    {
        "word": "penury",
        "partOfSpeech": "n.",
        "definition": "Indigence."
    },
    {
        "word": "perambulate",
        "partOfSpeech": "v.",
        "definition": "To walk about."
    },
    {
        "word": "perceive",
        "partOfSpeech": "v.",
        "definition": "To have knowledge of, or receive impressions concerning, through the medium of the body senses."
    },
    {
        "word": "perceptible",
        "partOfSpeech": "adj.",
        "definition": "Cognizable."
    },
    {
        "word": "perception",
        "partOfSpeech": "n.",
        "definition": "Knowledge through the senses of the existence and properties of matter or the external world."
    },
    {
        "word": "percipience",
        "partOfSpeech": "n.",
        "definition": "The act of perceiving."
    },
    {
        "word": "percipient",
        "partOfSpeech": "n.",
        "definition": "One who or that which perceives."
    },
    {
        "word": "percolate",
        "partOfSpeech": "v.",
        "definition": "To filter."
    },
    {
        "word": "percolator",
        "partOfSpeech": "n.",
        "definition": "A filter."
    },
    {
        "word": "percussion",
        "partOfSpeech": "n.",
        "definition": "The sharp striking of one body against another."
    },
    {
        "word": "peremptory",
        "partOfSpeech": "adj.",
        "definition": "Precluding question or appeal."
    },
    {
        "word": "perennial",
        "partOfSpeech": "adj.",
        "definition": "Continuing though the year or through many years."
    },
    {
        "word": "perfectible",
        "partOfSpeech": "adj.",
        "definition": "Capable of being made perfect."
    },
    {
        "word": "perfidy",
        "partOfSpeech": "n.",
        "definition": "Treachery."
    },
    {
        "word": "perforate",
        "partOfSpeech": "v.",
        "definition": "To make a hole or holes through."
    },
    {
        "word": "perform",
        "partOfSpeech": "v.",
        "definition": "To accomplish."
    },
    {
        "word": "perfumery",
        "partOfSpeech": "n.",
        "definition": "The preparation of perfumes."
    },
    {
        "word": "perfunctory",
        "partOfSpeech": "adj.",
        "definition": "Half-hearted."
    },
    {
        "word": "perhaps",
        "partOfSpeech": "adv.",
        "definition": "Possibly."
    },
    {
        "word": "perigee",
        "partOfSpeech": "n.",
        "definition": "The point in the orbit of the moon when it is nearest the earth."
    },
    {
        "word": "periodicity",
        "partOfSpeech": "n.",
        "definition": "The habit or characteristic of recurrence at regular intervals."
    },
    {
        "word": "peripatetic",
        "partOfSpeech": "adj.",
        "definition": "Walking about."
    },
    {
        "word": "perjure",
        "partOfSpeech": "v.",
        "definition": "To swear falsely to."
    },
    {
        "word": "perjury",
        "partOfSpeech": "n.",
        "definition": "A solemn assertion of a falsity."
    },
    {
        "word": "permanence",
        "partOfSpeech": "n.",
        "definition": "A continuance in the same state, or without any change that destroys the essential form or nature."
    },
    {
        "word": "permanent",
        "partOfSpeech": "adj.",
        "definition": "Durable."
    },
    {
        "word": "permeate",
        "partOfSpeech": "v.",
        "definition": "To pervade."
    },
    {
        "word": "permissible",
        "partOfSpeech": "adj.",
        "definition": "That may be allowed."
    },
    {
        "word": "permutation",
        "partOfSpeech": "n.",
        "definition": "Reciprocal change, different ordering of same items."
    },
    {
        "word": "pernicious",
        "partOfSpeech": "adj.",
        "definition": "Tending to kill or hurt."
    },
    {
        "word": "perpendicular",
        "partOfSpeech": "adj.",
        "definition": "Straight up and down."
    },
    {
        "word": "perpetrator",
        "partOfSpeech": "n.",
        "definition": "The doer of a wrong or a criminal act."
    },
    {
        "word": "perpetuate",
        "partOfSpeech": "v.",
        "definition": "To preserve from extinction or oblivion."
    },
    {
        "word": "perquisite",
        "partOfSpeech": "n.",
        "definition": "Any profit from service beyond the amount fixed as salary or wages."
    },
    {
        "word": "persecution",
        "partOfSpeech": "n.",
        "definition": "Harsh or malignant oppression."
    },
    {
        "word": "perseverance",
        "partOfSpeech": "n.",
        "definition": "A persistence in purpose and effort."
    },
    {
        "word": "persevere",
        "partOfSpeech": "v.",
        "definition": "To continue striving in spite of discouragements."
    },
    {
        "word": "persiflage",
        "partOfSpeech": "n.",
        "definition": "Banter."
    },
    {
        "word": "persist",
        "partOfSpeech": "v.",
        "definition": "To continue steadfast against opposition."
    },
    {
        "word": "persistence",
        "partOfSpeech": "n.",
        "definition": "A fixed adherence to a resolve, course of conduct, or the like."
    },
    {
        "word": "personage",
        "partOfSpeech": "n.",
        "definition": "A man or woman as an individual, especially one of rank or high station."
    },
    {
        "word": "personal",
        "partOfSpeech": "adj.",
        "definition": "Not general or public."
    },
    {
        "word": "personality",
        "partOfSpeech": "n.",
        "definition": "The attributes, taken collectively, that make up the character and nature of an individual."
    },
    {
        "word": "personnel",
        "partOfSpeech": "n.",
        "definition": "The force of persons collectively employed in some service."
    },
    {
        "word": "perspective",
        "partOfSpeech": "n.",
        "definition": "The relative importance of facts or matters from any special point of view."
    },
    {
        "word": "perspicacious",
        "partOfSpeech": "adj.",
        "definition": "Astute."
    },
    {
        "word": "perspicacity",
        "partOfSpeech": "n.",
        "definition": "Acuteness or discernment."
    },
    {
        "word": "perspicuous",
        "partOfSpeech": "adj.",
        "definition": "Lucid."
    },
    {
        "word": "perspiration",
        "partOfSpeech": "n.",
        "definition": "Sweat."
    },
    {
        "word": "perspire",
        "partOfSpeech": "v.",
        "definition": "To excrete through the pores of the skin."
    },
    {
        "word": "persuade",
        "partOfSpeech": "v.",
        "definition": "To win the mind of by argument, eloquence, evidence, or reflection."
    },
    {
        "word": "persuadable",
        "partOfSpeech": "adj.",
        "definition": "capable of influencing to action by entreaty, statement, or anything that moves the feelings."
    },
    {
        "word": "pertinacious",
        "partOfSpeech": "adj.",
        "definition": "Persistent or unyielding."
    },
    {
        "word": "pertinacity",
        "partOfSpeech": "n.",
        "definition": "Unyielding adherence."
    },
    {
        "word": "pertinent",
        "partOfSpeech": "adj.",
        "definition": "Relevant."
    },
    {
        "word": "perturb",
        "partOfSpeech": "v.",
        "definition": "To disturb greatly."
    },
    {
        "word": "perturbation",
        "partOfSpeech": "n.",
        "definition": "Mental excitement or confusion."
    },
    {
        "word": "perusal",
        "partOfSpeech": "n.",
        "definition": "The act of reading carefully or thoughtfully."
    },
    {
        "word": "pervade",
        "partOfSpeech": "v.",
        "definition": "To pass or spread through every part."
    },
    {
        "word": "pervasion",
        "partOfSpeech": "n.",
        "definition": "The state of spreading through every part."
    },
    {
        "word": "pervasive",
        "partOfSpeech": "adj.",
        "definition": "Thoroughly penetrating or permeating."
    },
    {
        "word": "perverse",
        "partOfSpeech": "adj.",
        "definition": "Unreasonable."
    },
    {
        "word": "perversion",
        "partOfSpeech": "n.",
        "definition": "Diversion from the true meaning or proper purpose."
    },
    {
        "word": "perversity",
        "partOfSpeech": "n.",
        "definition": "Wickedness."
    },
    {
        "word": "pervert",
        "partOfSpeech": "n.",
        "definition": "One who has forsaken a doctrine regarded as true for one esteemed false."
    },
    {
        "word": "pervious",
        "partOfSpeech": "adj.",
        "definition": "Admitting the entrance or passage of another substance."
    },
    {
        "word": "pestilence",
        "partOfSpeech": "n.",
        "definition": "A raging epidemic."
    },
    {
        "word": "pestilent",
        "partOfSpeech": "adj.",
        "definition": "Having a malign influence or effect."
    },
    {
        "word": "pestilential",
        "partOfSpeech": "adj.",
        "definition": "having the nature of or breeding pestilence."
    },
    {
        "word": "peter",
        "partOfSpeech": "v.",
        "definition": "To fail or lose power, efficiency, or value."
    },
    {
        "word": "petrify",
        "partOfSpeech": "v.",
        "definition": "To convert into a substance of stony hardness and character."
    },
    {
        "word": "petulance",
        "partOfSpeech": "n.",
        "definition": "The character or condition of being impatient, capricious or petulant."
    },
    {
        "word": "petulant",
        "partOfSpeech": "adj.",
        "definition": "Displaying impatience."
    },
    {
        "word": "pharmacopoeia",
        "partOfSpeech": "n.",
        "definition": "A book containing the formulas and methods of preparation of medicines for the use of druggists."
    },
    {
        "word": "pharmacy",
        "partOfSpeech": "n.",
        "definition": "The art or business of compounding and dispensing medicines."
    },
    {
        "word": "phenomenal",
        "partOfSpeech": "adj.",
        "definition": "Extraordinary or marvelous."
    },
    {
        "word": "phenomenon",
        "partOfSpeech": "n.",
        "definition": "Any unusual occurrence."
    },
    {
        "word": "philander",
        "partOfSpeech": "v.",
        "definition": "To play at courtship with a woman."
    },
    {
        "word": "philanthropic",
        "partOfSpeech": "adj.",
        "definition": "Benevolent."
    },
    {
        "word": "philanthropist",
        "partOfSpeech": "n.",
        "definition": "One who endeavors to help his fellow men."
    },
    {
        "word": "philanthropy",
        "partOfSpeech": "n.",
        "definition": "Active humanitarianism."
    },
    {
        "word": "philately",
        "partOfSpeech": "n.",
        "definition": "The study and collection of stamps."
    },
    {
        "word": "philharmonic",
        "partOfSpeech": "adj.",
        "definition": "Fond of music."
    },
    {
        "word": "philogynist",
        "partOfSpeech": "n.",
        "definition": "One who is fond of women."
    },
    {
        "word": "philologist",
        "partOfSpeech": "n.",
        "definition": "An expert in linguistics."
    },
    {
        "word": "philology",
        "partOfSpeech": "n.",
        "definition": "The study of language in connection with history and literature."
    },
    {
        "word": "philosophize",
        "partOfSpeech": "v.",
        "definition": "To seek ultimate causes and principles."
    },
    {
        "word": "philosophy",
        "partOfSpeech": "n.",
        "definition": "The general principles, laws, or causes that furnish the rational explanation of anything."
    },
    {
        "word": "phlegmatic",
        "partOfSpeech": "adj.",
        "definition": "Not easily roused to feeling or action."
    },
    {
        "word": "phonetic",
        "partOfSpeech": "adj.",
        "definition": "Representing articulate sounds or speech."
    },
    {
        "word": "phonic",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the nature of sound."
    },
    {
        "word": "phonogram",
        "partOfSpeech": "n.",
        "definition": "A graphic character symbolizing an articulate sound."
    },
    {
        "word": "phonology",
        "partOfSpeech": "n.",
        "definition": "The science of human vocal sounds."
    },
    {
        "word": "phosphorescence",
        "partOfSpeech": "n.",
        "definition": "The property of emitting light."
    },
    {
        "word": "photoelectric",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the combined action of light and electricity."
    },
    {
        "word": "photometer",
        "partOfSpeech": "n.",
        "definition": "Any instrument for measuring the intensity of light or comparing the intensity of two lights."
    },
    {
        "word": "photometry",
        "partOfSpeech": "n.",
        "definition": "The art of measuring the intensity of light."
    },
    {
        "word": "physicist",
        "partOfSpeech": "n.",
        "definition": "A specialist in the science that treats of the phenomena associated with matter and energy."
    },
    {
        "word": "physics",
        "partOfSpeech": "n.",
        "definition": "The science that treats of the phenomena associated with matter and energy."
    },
    {
        "word": "physiocracy",
        "partOfSpeech": "n.",
        "definition": "The doctrine that land and its products are the only true wealth."
    },
    {
        "word": "physiognomy",
        "partOfSpeech": "n.",
        "definition": "The external appearance merely."
    },
    {
        "word": "physiography",
        "partOfSpeech": "n.",
        "definition": "Description of nature."
    },
    {
        "word": "physiology",
        "partOfSpeech": "n.",
        "definition": "The science of organic functions."
    },
    {
        "word": "physique",
        "partOfSpeech": "n.",
        "definition": "The physical structure or organization of a person."
    },
    {
        "word": "picayune",
        "partOfSpeech": "adj.",
        "definition": "Of small value."
    },
    {
        "word": "piccolo",
        "partOfSpeech": "n.",
        "definition": "A small flute."
    },
    {
        "word": "piece",
        "partOfSpeech": "n.",
        "definition": "A loose or separated part, as distinguished from the whole or the mass."
    },
    {
        "word": "piecemeal",
        "partOfSpeech": "adv.",
        "definition": "Gradually."
    },
    {
        "word": "pillage",
        "partOfSpeech": "n.",
        "definition": "Open robbery, as in war."
    },
    {
        "word": "pillory",
        "partOfSpeech": "n.",
        "definition": "A wooden framework in which an offender is fastened to boards and is exposed to public scorn."
    },
    {
        "word": "pincers",
        "partOfSpeech": "n.",
        "definition": "An instrument having two lever-handles and two jaws working on a pivot."
    },
    {
        "word": "pinchers",
        "partOfSpeech": "n.",
        "definition": "An instrument having two jaws working on a pivot."
    },
    {
        "word": "pinnacle",
        "partOfSpeech": "n.",
        "definition": "A high or topmost point, as a mountain-peak."
    },
    {
        "word": "pioneer",
        "partOfSpeech": "n.",
        "definition": "One among the first to explore a country."
    },
    {
        "word": "pious",
        "partOfSpeech": "adj.",
        "definition": "Religious."
    },
    {
        "word": "pique",
        "partOfSpeech": "v.",
        "definition": "To excite a slight degree of anger in."
    },
    {
        "word": "piteous",
        "partOfSpeech": "adj.",
        "definition": "Compassionate."
    },
    {
        "word": "pitiable",
        "partOfSpeech": "adj.",
        "definition": "Contemptible."
    },
    {
        "word": "pitiful",
        "partOfSpeech": "adj.",
        "definition": "Wretched."
    },
    {
        "word": "pitiless",
        "partOfSpeech": "adj.",
        "definition": "Hard-hearted."
    },
    {
        "word": "pittance",
        "partOfSpeech": "n.",
        "definition": "Any small portion or meager allowance."
    },
    {
        "word": "placate",
        "partOfSpeech": "v.",
        "definition": "To bring from a state of angry or hostile feeling to one of patience or friendliness."
    },
    {
        "word": "placid",
        "partOfSpeech": "adj.",
        "definition": "Serene."
    },
    {
        "word": "plagiarism",
        "partOfSpeech": "n.",
        "definition": "The stealing of passages from the writings of another and publishing them as one's own."
    },
    {
        "word": "planisphere",
        "partOfSpeech": "n.",
        "definition": "A polar projection of the heavens on a chart."
    },
    {
        "word": "plasticity",
        "partOfSpeech": "n.",
        "definition": "The property of some substances through which the form of the mass can readily be changed."
    },
    {
        "word": "platitude",
        "partOfSpeech": "n.",
        "definition": "A written or spoken statement that is flat, dull, or commonplace."
    },
    {
        "word": "plaudit",
        "partOfSpeech": "n.",
        "definition": "An expression of applause."
    },
    {
        "word": "plausible",
        "partOfSpeech": "adj.",
        "definition": "Seeming likely to be true, though open to doubt."
    },
    {
        "word": "playful",
        "partOfSpeech": "adj.",
        "definition": "Frolicsome."
    },
    {
        "word": "playwright",
        "partOfSpeech": "n.",
        "definition": "A maker of plays for the stage."
    },
    {
        "word": "plea",
        "partOfSpeech": "n.",
        "definition": "An argument to obtain some desired action."
    },
    {
        "word": "pleasant",
        "partOfSpeech": "adj.",
        "definition": "Agreeable."
    },
    {
        "word": "pleasurable",
        "partOfSpeech": "adj.",
        "definition": "Affording gratification."
    },
    {
        "word": "plebeian",
        "partOfSpeech": "adj.",
        "definition": "Common."
    },
    {
        "word": "pledgee",
        "partOfSpeech": "n.",
        "definition": "The person to whom anything is pledged."
    },
    {
        "word": "pledgeor",
        "partOfSpeech": "n.",
        "definition": "One who gives a pledge."
    },
    {
        "word": "plenary",
        "partOfSpeech": "adj.",
        "definition": "Entire."
    },
    {
        "word": "plenipotentiary",
        "partOfSpeech": "n.",
        "definition": "A person fully empowered to transact any business."
    },
    {
        "word": "plenitude",
        "partOfSpeech": "n.",
        "definition": "Abundance."
    },
    {
        "word": "plenteous",
        "partOfSpeech": "adj.",
        "definition": "Abundant."
    },
    {
        "word": "plumb",
        "partOfSpeech": "n.",
        "definition": "A weight suspended by a line to test the verticality of something."
    },
    {
        "word": "plummet",
        "partOfSpeech": "n.",
        "definition": "A piece of lead for making soundings, adjusting walls to the vertical."
    },
    {
        "word": "pluperfect",
        "partOfSpeech": "adj.",
        "definition": "Expressing past time or action prior to some other past time or action."
    },
    {
        "word": "plural",
        "partOfSpeech": "adj.",
        "definition": "Containing or consisting of more than one."
    },
    {
        "word": "plurality",
        "partOfSpeech": "n.",
        "definition": "A majority."
    },
    {
        "word": "plutocracy",
        "partOfSpeech": "n.",
        "definition": "A wealthy class in a political community who control the government by means of their money."
    },
    {
        "word": "pneumatic",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to or consisting of air or gas."
    },
    {
        "word": "poesy",
        "partOfSpeech": "n.",
        "definition": "Poetry."
    },
    {
        "word": "poetaster",
        "partOfSpeech": "n.",
        "definition": "An inferior poet."
    },
    {
        "word": "poetic",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to poetry."
    },
    {
        "word": "poetics",
        "partOfSpeech": "n.",
        "definition": "The rules and principles of poetry."
    },
    {
        "word": "poignancy",
        "partOfSpeech": "n.",
        "definition": "Severity or acuteness, especially of pain or grief."
    },
    {
        "word": "poignant",
        "partOfSpeech": "adj.",
        "definition": "Severely painful or acute to the spirit."
    },
    {
        "word": "poise",
        "partOfSpeech": "n.",
        "definition": "Equilibrium."
    },
    {
        "word": "polar",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the poles of a sphere, especially of the earth."
    },
    {
        "word": "polemics",
        "partOfSpeech": "n.",
        "definition": "The art of controversy or disputation."
    },
    {
        "word": "pollen",
        "partOfSpeech": "n.",
        "definition": "The fine dust-like grains or powder formed within the anther of a flowering plant."
    },
    {
        "word": "pollute",
        "partOfSpeech": "v.",
        "definition": "To contaminate."
    },
    {
        "word": "polyarchy",
        "partOfSpeech": "n.",
        "definition": "Government by several or many persons of what-ever class."
    },
    {
        "word": "polycracy",
        "partOfSpeech": "n.",
        "definition": "The rule of many."
    },
    {
        "word": "polygamy",
        "partOfSpeech": "n.",
        "definition": "the fact or condition of having more than one wife or husband at once."
    },
    {
        "word": "polyglot",
        "partOfSpeech": "adj.",
        "definition": "Speaking several tongues."
    },
    {
        "word": "polygon",
        "partOfSpeech": "n.",
        "definition": "A figure having many angles."
    },
    {
        "word": "polyhedron",
        "partOfSpeech": "n.",
        "definition": "A solid bounded by plane faces, especially by more than four."
    },
    {
        "word": "polysyllable",
        "partOfSpeech": "adj.",
        "definition": "Having several syllables, especially more than three syllables."
    },
    {
        "word": "polytechnic",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to, embracing, or practicing many arts."
    },
    {
        "word": "polytheism",
        "partOfSpeech": "n.",
        "definition": "The doctrine or belief that there are more gods than one."
    },
    {
        "word": "pommel",
        "partOfSpeech": "v.",
        "definition": "To beat with something thick or bulky."
    },
    {
        "word": "pomposity",
        "partOfSpeech": "n.",
        "definition": "The quality of being marked by an assumed stateliness and impressiveness of manner."
    },
    {
        "word": "pompous",
        "partOfSpeech": "adj.",
        "definition": "Marked by an assumed stateliness and impressiveness of manner."
    },
    {
        "word": "ponder",
        "partOfSpeech": "v.",
        "definition": "To meditate or reflect upon."
    },
    {
        "word": "ponderous",
        "partOfSpeech": "adj.",
        "definition": "Unusually weighty or forcible."
    },
    {
        "word": "pontiff",
        "partOfSpeech": "n.",
        "definition": "The Pope."
    },
    {
        "word": "populace",
        "partOfSpeech": "n.",
        "definition": "The common people."
    },
    {
        "word": "populous",
        "partOfSpeech": "adj.",
        "definition": "Containing many inhabitants, especially in proportion to the territory."
    },
    {
        "word": "portend",
        "partOfSpeech": "v.",
        "definition": "To indicate as being about to happen, especially by previous signs."
    },
    {
        "word": "portent",
        "partOfSpeech": "n.",
        "definition": "Anything that indicates what is to happen."
    },
    {
        "word": "portfolio",
        "partOfSpeech": "n.",
        "definition": "A portable case for holding writing-materials, drawings, etc."
    },
    {
        "word": "posit",
        "partOfSpeech": "v.",
        "definition": "To present in an orderly manner."
    },
    {
        "word": "position",
        "partOfSpeech": "n.",
        "definition": "The manner in which a thing is placed."
    },
    {
        "word": "positive",
        "partOfSpeech": "adj.",
        "definition": "Free from doubt or hesitation."
    },
    {
        "word": "posse",
        "partOfSpeech": "n.",
        "definition": "A force of men."
    },
    {
        "word": "possess",
        "partOfSpeech": "v.",
        "definition": "To own."
    },
    {
        "word": "possession",
        "partOfSpeech": "n.",
        "definition": "The having, holding, or detention of property in one's power or command."
    },
    {
        "word": "possessive",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the having, holding, or detention of property in one's power or command."
    },
    {
        "word": "possessor",
        "partOfSpeech": "n.",
        "definition": "One who owns, enjoys, or controls anything, as property."
    },
    {
        "word": "possible",
        "partOfSpeech": "adj.",
        "definition": "Being not beyond the reach of power natural, moral, or supernatural."
    },
    {
        "word": "postdate",
        "partOfSpeech": "v.",
        "definition": "To make the date of any writing later than the real date."
    },
    {
        "word": "posterior",
        "partOfSpeech": "n.",
        "definition": "The hinder part."
    },
    {
        "word": "postgraduate",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to studies that are pursued after receiving a degree."
    },
    {
        "word": "postscript",
        "partOfSpeech": "n.",
        "definition": "Something added to a letter after the writer's signature."
    },
    {
        "word": "potency",
        "partOfSpeech": "n.",
        "definition": "Power."
    },
    {
        "word": "potent",
        "partOfSpeech": "adj.",
        "definition": "Physically powerful."
    },
    {
        "word": "potentate",
        "partOfSpeech": "n.",
        "definition": "One possessed of great power or sway."
    },
    {
        "word": "potential",
        "partOfSpeech": "n.",
        "definition": "Anything that may be possible."
    },
    {
        "word": "potion",
        "partOfSpeech": "n.",
        "definition": "A dose of liquid medicine."
    },
    {
        "word": "powerless",
        "partOfSpeech": "adj.",
        "definition": "Impotent."
    },
    {
        "word": "practicable",
        "partOfSpeech": "adj.",
        "definition": "Feasible."
    },
    {
        "word": "prate",
        "partOfSpeech": "v.",
        "definition": "To talk about vainly or foolishly."
    },
    {
        "word": "prattle",
        "partOfSpeech": "v.",
        "definition": "To utter in simple or childish talk."
    },
    {
        "word": "preamble",
        "partOfSpeech": "n.",
        "definition": "A statement introductory to and explanatory of what follows."
    },
    {
        "word": "precarious",
        "partOfSpeech": "adj.",
        "definition": "Perilous."
    },
    {
        "word": "precaution",
        "partOfSpeech": "n.",
        "definition": "A provision made in advance for some possible emergency or danger."
    },
    {
        "word": "precede",
        "partOfSpeech": "v.",
        "definition": "To happen first."
    },
    {
        "word": "precedence",
        "partOfSpeech": "n.",
        "definition": "Priority in place, time, or rank."
    },
    {
        "word": "precedent",
        "partOfSpeech": "n.",
        "definition": "An instance that may serve as a guide or basis for a rule."
    },
    {
        "word": "precedential",
        "partOfSpeech": "adj.",
        "definition": "Of the nature of an instance that may serve as a guide or basis for a rule."
    },
    {
        "word": "precession",
        "partOfSpeech": "n.",
        "definition": "The act of going forward."
    },
    {
        "word": "precipice",
        "partOfSpeech": "n.",
        "definition": "A high and very steep or approximately vertical cliff."
    },
    {
        "word": "precipitant",
        "partOfSpeech": "adj.",
        "definition": "Moving onward quickly and heedlessly."
    },
    {
        "word": "precipitate",
        "partOfSpeech": "v.",
        "definition": "To force forward prematurely."
    },
    {
        "word": "precise",
        "partOfSpeech": "adj.",
        "definition": "Exact."
    },
    {
        "word": "precision",
        "partOfSpeech": "n.",
        "definition": "Accuracy of limitation, definition, or adjustment."
    },
    {
        "word": "preclude",
        "partOfSpeech": "v.",
        "definition": "To prevent."
    },
    {
        "word": "precocious",
        "partOfSpeech": "adj.",
        "definition": "Having the mental faculties prematurely developed."
    },
    {
        "word": "precursor",
        "partOfSpeech": "n.",
        "definition": "A forerunner or herald."
    },
    {
        "word": "predatory",
        "partOfSpeech": "adj.",
        "definition": "Prone to pillaging."
    },
    {
        "word": "predecessor",
        "partOfSpeech": "n.",
        "definition": "An incumbent of a given office previous to another."
    },
    {
        "word": "predicament",
        "partOfSpeech": "n.",
        "definition": "A difficult, trying situation or plight."
    },
    {
        "word": "predicate",
        "partOfSpeech": "v.",
        "definition": "To state as belonging to something."
    },
    {
        "word": "predict",
        "partOfSpeech": "v.",
        "definition": "To foretell."
    },
    {
        "word": "prediction",
        "partOfSpeech": "n.",
        "definition": "A prophecy."
    },
    {
        "word": "predominance",
        "partOfSpeech": "n.",
        "definition": "Ascendancy or preponderance."
    },
    {
        "word": "predominant",
        "partOfSpeech": "adj.",
        "definition": "Superior in power, influence, effectiveness, number, or degree."
    },
    {
        "word": "predominate",
        "partOfSpeech": "v.",
        "definition": "To be chief in importance, quantity, or degree."
    },
    {
        "word": "preeminence",
        "partOfSpeech": "n.",
        "definition": "Special eminence."
    },
    {
        "word": "preempt",
        "partOfSpeech": "v.",
        "definition": "To secure the right of preference in the purchase of public land."
    },
    {
        "word": "preemption",
        "partOfSpeech": "n.",
        "definition": "The right or act of purchasing before others."
    },
    {
        "word": "preengage",
        "partOfSpeech": "v.",
        "definition": "To preoccupy."
    },
    {
        "word": "preestablish",
        "partOfSpeech": "v.",
        "definition": "To settle or arrange beforehand."
    },
    {
        "word": "preexist",
        "partOfSpeech": "v.",
        "definition": "To exist at a period or in a state earlier than something else."
    },
    {
        "word": "preexistence",
        "partOfSpeech": "n.",
        "definition": "Existence antecedent to something."
    },
    {
        "word": "preface",
        "partOfSpeech": "n.",
        "definition": "A brief explanation or address to the reader, at the beginning of a book."
    },
    {
        "word": "prefatory",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to a brief explanation to the reader at the beginning of a book."
    },
    {
        "word": "prefer",
        "partOfSpeech": "v.",
        "definition": "To hold in higher estimation."
    },
    {
        "word": "preferable",
        "partOfSpeech": "adj.",
        "definition": "More desirable than others."
    },
    {
        "word": "preference",
        "partOfSpeech": "n.",
        "definition": "An object of favor or choice."
    },
    {
        "word": "preferential",
        "partOfSpeech": "adj.",
        "definition": "Possessing, giving, or constituting preference or priority."
    },
    {
        "word": "preferment",
        "partOfSpeech": "n.",
        "definition": "Preference."
    },
    {
        "word": "prefix",
        "partOfSpeech": "v.",
        "definition": "To attach at the beginning."
    },
    {
        "word": "prehensible",
        "partOfSpeech": "adj.",
        "definition": "Capable of being grasped."
    },
    {
        "word": "prehensile",
        "partOfSpeech": "adj.",
        "definition": "Adapted for grasping or holding."
    },
    {
        "word": "prehension",
        "partOfSpeech": "n.",
        "definition": "The act of laying hold of or grasping."
    },
    {
        "word": "prejudice",
        "partOfSpeech": "n.",
        "definition": "A judgment or opinion formed without due examination of the facts."
    },
    {
        "word": "prelacy",
        "partOfSpeech": "n.",
        "definition": "A system of church government."
    },
    {
        "word": "prelate",
        "partOfSpeech": "n.",
        "definition": "One of a higher order of clergy having direct authority over other clergy."
    },
    {
        "word": "prelude",
        "partOfSpeech": "n.",
        "definition": "An introductory or opening performance."
    },
    {
        "word": "premature",
        "partOfSpeech": "adj.",
        "definition": "Coming too soon."
    },
    {
        "word": "premier",
        "partOfSpeech": "adj.",
        "definition": "First in rank or position."
    },
    {
        "word": "premise",
        "partOfSpeech": "n.",
        "definition": "A judgment as a conclusion."
    },
    {
        "word": "premonition",
        "partOfSpeech": "n.",
        "definition": "Foreboding."
    },
    {
        "word": "preoccupation",
        "partOfSpeech": "n.",
        "definition": "The state of having the mind, attention, or inclination preoccupied."
    },
    {
        "word": "preoccupy",
        "partOfSpeech": "v.",
        "definition": "To fill the mind of a person to the exclusion of other subjects."
    },
    {
        "word": "preordain",
        "partOfSpeech": "v.",
        "definition": "To foreordain."
    },
    {
        "word": "preparation",
        "partOfSpeech": "n.",
        "definition": "An act or proceeding designed to bring about some event."
    },
    {
        "word": "preparatory",
        "partOfSpeech": "adj.",
        "definition": "Having to do with what is preliminary."
    },
    {
        "word": "preponderant",
        "partOfSpeech": "adj.",
        "definition": "Prevalent."
    },
    {
        "word": "preponderate",
        "partOfSpeech": "v.",
        "definition": "To exceed in influence or power."
    },
    {
        "word": "prepossession",
        "partOfSpeech": "n.",
        "definition": "A preconceived liking."
    },
    {
        "word": "preposterous",
        "partOfSpeech": "adj.",
        "definition": "Utterly ridiculous or absurd."
    },
    {
        "word": "prerogative",
        "partOfSpeech": "adj.",
        "definition": "Having superior rank or precedence."
    },
    {
        "word": "presage",
        "partOfSpeech": "v.",
        "definition": "To foretell."
    },
    {
        "word": "prescience",
        "partOfSpeech": "n.",
        "definition": "Knowledge of events before they take place."
    },
    {
        "word": "prescient",
        "partOfSpeech": "adj.",
        "definition": "Foreknowing."
    },
    {
        "word": "prescript",
        "partOfSpeech": "adj.",
        "definition": "Prescribed as a rule or model."
    },
    {
        "word": "prescriptible",
        "partOfSpeech": "adj.",
        "definition": "Derived from authoritative direction."
    },
    {
        "word": "prescription",
        "partOfSpeech": "n.",
        "definition": "An authoritative direction."
    },
    {
        "word": "presentient",
        "partOfSpeech": "adj.",
        "definition": "Perceiving or feeling beforehand."
    },
    {
        "word": "presentiment",
        "partOfSpeech": "n.",
        "definition": "Foreboding."
    },
    {
        "word": "presentment",
        "partOfSpeech": "n.",
        "definition": "Semblance."
    },
    {
        "word": "preservation",
        "partOfSpeech": "n.",
        "definition": "Conservation."
    },
    {
        "word": "presumption",
        "partOfSpeech": "n.",
        "definition": "That which may be logically assumed to be true until disproved."
    },
    {
        "word": "presumptuous",
        "partOfSpeech": "adj.",
        "definition": "Assuming too much."
    },
    {
        "word": "pretension",
        "partOfSpeech": "n.",
        "definition": "A bold or presumptuous assertion."
    },
    {
        "word": "pretentious",
        "partOfSpeech": "adj.",
        "definition": "Marked by pretense, conceit, or display."
    },
    {
        "word": "preternatural",
        "partOfSpeech": "adj.",
        "definition": "Extraordinary."
    },
    {
        "word": "pretext",
        "partOfSpeech": "n.",
        "definition": "A fictitious reason or motive."
    },
    {
        "word": "prevalence",
        "partOfSpeech": "n.",
        "definition": "Frequency."
    },
    {
        "word": "prevalent",
        "partOfSpeech": "adj.",
        "definition": "Of wide extent or frequent occurrence."
    },
    {
        "word": "prevaricate",
        "partOfSpeech": "v.",
        "definition": "To use ambiguous or evasive language for the purpose of deceiving or diverting attention."
    },
    {
        "word": "prevention",
        "partOfSpeech": "n.",
        "definition": "Thwarting."
    },
    {
        "word": "prickle",
        "partOfSpeech": "v.",
        "definition": "To puncture slightly with fine, sharp points."
    },
    {
        "word": "priggish",
        "partOfSpeech": "adj.",
        "definition": "Conceited."
    },
    {
        "word": "prim",
        "partOfSpeech": "adj.",
        "definition": "Stiffly proper."
    },
    {
        "word": "prima",
        "partOfSpeech": "adj.",
        "definition": "First."
    },
    {
        "word": "primer",
        "partOfSpeech": "n.",
        "definition": "An elementary reading-book for children."
    },
    {
        "word": "primeval",
        "partOfSpeech": "adj.",
        "definition": "Belonging to the first ages."
    },
    {
        "word": "primitive",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the beginning or early times."
    },
    {
        "word": "principal",
        "partOfSpeech": "adj.",
        "definition": "Most important."
    },
    {
        "word": "principality",
        "partOfSpeech": "n.",
        "definition": "The territory of a reigning prince."
    },
    {
        "word": "principle",
        "partOfSpeech": "n.",
        "definition": "A general truth or proposition."
    },
    {
        "word": "priory",
        "partOfSpeech": "n.",
        "definition": "A monastic house."
    },
    {
        "word": "pristine",
        "partOfSpeech": "adj.",
        "definition": "Primitive."
    },
    {
        "word": "privateer",
        "partOfSpeech": "n.",
        "definition": "A vessel owned and officered by private persons, but carrying on maritime war."
    },
    {
        "word": "privilege",
        "partOfSpeech": "n.",
        "definition": "A right or immunity not enjoyed by all, or that may be enjoyed only under special conditions."
    },
    {
        "word": "privity",
        "partOfSpeech": "n.",
        "definition": "Knowledge shared with another or others regarding a private matter."
    },
    {
        "word": "privy",
        "partOfSpeech": "adj.",
        "definition": "Participating with another or others in the knowledge of a secret transaction."
    },
    {
        "word": "probate",
        "partOfSpeech": "adj.",
        "definition": "Relating to making proof, as of a will."
    },
    {
        "word": "probation",
        "partOfSpeech": "n.",
        "definition": "Any proceeding designed to ascertain or test character, qualification, or the like."
    },
    {
        "word": "probe",
        "partOfSpeech": "v.",
        "definition": "To search through and through."
    },
    {
        "word": "probity",
        "partOfSpeech": "n.",
        "definition": "Virtue or integrity tested and confirmed."
    },
    {
        "word": "procedure",
        "partOfSpeech": "n.",
        "definition": "A manner or method of acting."
    },
    {
        "word": "proceed",
        "partOfSpeech": "v.",
        "definition": "To renew motion or action, as after rest or interruption."
    },
    {
        "word": "proclamation",
        "partOfSpeech": "n.",
        "definition": "Any announcement made in a public manner."
    },
    {
        "word": "procrastinate",
        "partOfSpeech": "v.",
        "definition": "To put off till tomorrow or till a future time."
    },
    {
        "word": "procrastination",
        "partOfSpeech": "n.",
        "definition": "Delay."
    },
    {
        "word": "proctor",
        "partOfSpeech": "n.",
        "definition": "An agent acting for another."
    },
    {
        "word": "prodigal",
        "partOfSpeech": "n.",
        "definition": "One wasteful or extravagant, especially in the use of money or property."
    },
    {
        "word": "prodigious",
        "partOfSpeech": "adj.",
        "definition": "Immense."
    },
    {
        "word": "prodigy",
        "partOfSpeech": "n.",
        "definition": "A person or thing of very remarkable gifts or qualities."
    },
    {
        "word": "productive",
        "partOfSpeech": "adj.",
        "definition": "Yielding in abundance."
    },
    {
        "word": "profession",
        "partOfSpeech": "n.",
        "definition": "Any calling or occupation involving special mental or other special disciplines."
    },
    {
        "word": "professor",
        "partOfSpeech": "n.",
        "definition": "A public teacher of the highest grade in a university or college."
    },
    {
        "word": "proffer",
        "partOfSpeech": "v.",
        "definition": "To offer to another for acceptance."
    },
    {
        "word": "proficiency",
        "partOfSpeech": "n.",
        "definition": "An advanced state of acquirement, as in some knowledge, art, or science."
    },
    {
        "word": "proficient",
        "partOfSpeech": "adj.",
        "definition": "Possessing ample and ready knowledge or of skill in any art, science, or i ndustry."
    },
    {
        "word": "profile",
        "partOfSpeech": "n.",
        "definition": "An outline or contour."
    },
    {
        "word": "profiteer",
        "partOfSpeech": "n.",
        "definition": "One who profits."
    },
    {
        "word": "profligacy",
        "partOfSpeech": "n.",
        "definition": "Shameless viciousness."
    },
    {
        "word": "profligate",
        "partOfSpeech": "adj.",
        "definition": "Abandoned to vice."
    },
    {
        "word": "profuse",
        "partOfSpeech": "adj.",
        "definition": "Produced or displayed in overabundance."
    },
    {
        "word": "progeny",
        "partOfSpeech": "n.",
        "definition": "Offspring."
    },
    {
        "word": "progression",
        "partOfSpeech": "n.",
        "definition": "A moving forward or proceeding in course."
    },
    {
        "word": "prohibition",
        "partOfSpeech": "n.",
        "definition": "A decree or an order forbidding something."
    },
    {
        "word": "prohibitionist",
        "partOfSpeech": "n.",
        "definition": "One who favors the prohibition by law of the manufacture and sale of alcoholic beverages."
    },
    {
        "word": "prohibitory",
        "partOfSpeech": "adj.",
        "definition": "Involving or equivalent to prohibition, especially of the sale of alcoholic beverages."
    },
    {
        "word": "projection",
        "partOfSpeech": "n.",
        "definition": "A prominence."
    },
    {
        "word": "proletarian",
        "partOfSpeech": "n.",
        "definition": "A person of the lowest or poorest class."
    },
    {
        "word": "prolific",
        "partOfSpeech": "adj.",
        "definition": "Producing offspring or fruit."
    },
    {
        "word": "prolix",
        "partOfSpeech": "adj.",
        "definition": "Verbose."
    },
    {
        "word": "prologue",
        "partOfSpeech": "n.",
        "definition": "A prefatory statement or explanation to a poem, discourse, or performance."
    },
    {
        "word": "prolong",
        "partOfSpeech": "v.",
        "definition": "To extend in time or duration."
    },
    {
        "word": "promenade",
        "partOfSpeech": "v.",
        "definition": "To walk for amusement or exercise."
    },
    {
        "word": "prominence",
        "partOfSpeech": "n.",
        "definition": "The quality of being noticeable or distinguished."
    },
    {
        "word": "prominent",
        "partOfSpeech": "adj.",
        "definition": "Conspicuous in position, character, or importance."
    },
    {
        "word": "promiscuous",
        "partOfSpeech": "adj.",
        "definition": "Brought together without order, distinction, or design (for sex)."
    },
    {
        "word": "promissory",
        "partOfSpeech": "adj.",
        "definition": "Expressing an engagement to pay."
    },
    {
        "word": "promontory",
        "partOfSpeech": "n.",
        "definition": "A high point of land extending outward from the coastline into the sea."
    },
    {
        "word": "promoter",
        "partOfSpeech": "n.",
        "definition": "A furtherer, forwarder, or encourager."
    },
    {
        "word": "promulgate",
        "partOfSpeech": "v.",
        "definition": "To proclaim."
    },
    {
        "word": "propaganda",
        "partOfSpeech": "n.",
        "definition": "Any institution or systematic scheme for pr opagating a doctrine or system."
    },
    {
        "word": "propagate",
        "partOfSpeech": "v.",
        "definition": "To spread abroad or from person to person."
    },
    {
        "word": "propel",
        "partOfSpeech": "v.",
        "definition": "To drive or urge forward."
    },
    {
        "word": "propellant",
        "partOfSpeech": "adj.",
        "definition": "Propelling."
    },
    {
        "word": "propeller",
        "partOfSpeech": "n.",
        "definition": "One who or that which propels."
    },
    {
        "word": "prophecy",
        "partOfSpeech": "n.",
        "definition": "Any prediction or foretelling."
    },
    {
        "word": "prophesy",
        "partOfSpeech": "v.",
        "definition": "To predict or foretell, especially under divine inspiration and guidance."
    },
    {
        "word": "propitious",
        "partOfSpeech": "adj.",
        "definition": "Kindly disposed."
    },
    {
        "word": "proportionate",
        "partOfSpeech": "adj.",
        "definition": "Being in proportion."
    },
    {
        "word": "propriety",
        "partOfSpeech": "n.",
        "definition": "Accordance with recognized usage, custom, or principles."
    },
    {
        "word": "propulsion",
        "partOfSpeech": "n.",
        "definition": "A driving onward or forward."
    },
    {
        "word": "prosaic",
        "partOfSpeech": "adj.",
        "definition": "Unimaginative."
    },
    {
        "word": "proscenium",
        "partOfSpeech": "n.",
        "definition": "That part of the stage between the curtain and the orchestra."
    },
    {
        "word": "proscribe",
        "partOfSpeech": "v.",
        "definition": "To reject, as a teaching or a practice, with condemnation or denunciation."
    },
    {
        "word": "proscription",
        "partOfSpeech": "n.",
        "definition": "Any act of condemnation and rejection from favor and privilege."
    },
    {
        "word": "proselyte",
        "partOfSpeech": "n.",
        "definition": "One who has been won over from one religious belief to another."
    },
    {
        "word": "prosody",
        "partOfSpeech": "n.",
        "definition": "The science of poetical forms."
    },
    {
        "word": "prospector",
        "partOfSpeech": "n.",
        "definition": "One who makes exploration, search, or examination, especially for minerals."
    },
    {
        "word": "prospectus",
        "partOfSpeech": "n.",
        "definition": "A paper or pamphlet containing information of a proposed undertaking."
    },
    {
        "word": "prostrate",
        "partOfSpeech": "adj.",
        "definition": "Lying prone, or with the head to the ground."
    },
    {
        "word": "protagonist",
        "partOfSpeech": "n.",
        "definition": "A leader in any enterprise or contest."
    },
    {
        "word": "protection",
        "partOfSpeech": "n.",
        "definition": "Preservation from harm, danger, annoyance, or any other evil."
    },
    {
        "word": "protective",
        "partOfSpeech": "adj.",
        "definition": "Sheltering."
    },
    {
        "word": "protector",
        "partOfSpeech": "n.",
        "definition": "A defender."
    },
    {
        "word": "protégé",
        "partOfSpeech": "n.",
        "definition": "One specially cared for and favored by another usually older person."
    },
    {
        "word": "Protestant",
        "partOfSpeech": "n.",
        "definition": "A Christian who denies the authority of the Pope and holds the right of special judgment."
    },
    {
        "word": "protomartyr",
        "partOfSpeech": "n.",
        "definition": "The earliest victim in any cause."
    },
    {
        "word": "protocol",
        "partOfSpeech": "n.",
        "definition": "A declaration or memorandum of agreement less solemn and formal than a treaty."
    },
    {
        "word": "protoplasm",
        "partOfSpeech": "n.",
        "definition": "The substance that forms the principal portion of an animal or vegetable cell."
    },
    {
        "word": "prototype",
        "partOfSpeech": "n.",
        "definition": "A work, original in character, afterward imitated in form or spirit."
    },
    {
        "word": "protract",
        "partOfSpeech": "v.",
        "definition": "To prolong."
    },
    {
        "word": "protrude",
        "partOfSpeech": "v.",
        "definition": "To push out or thrust forth."
    },
    {
        "word": "protrusion",
        "partOfSpeech": "n.",
        "definition": "The act of protruding."
    },
    {
        "word": "protuberance",
        "partOfSpeech": "n.",
        "definition": "Something that swells out from a surrounding surface."
    },
    {
        "word": "protuberant",
        "partOfSpeech": "adj.",
        "definition": "Bulging."
    },
    {
        "word": "protuberate",
        "partOfSpeech": "v.",
        "definition": "To swell or bulge beyond the surrounding surface."
    },
    {
        "word": "proverb",
        "partOfSpeech": "n.",
        "definition": "A brief, pithy saying, condensing in witty or striking form the wisdom of experience."
    },
    {
        "word": "provident",
        "partOfSpeech": "adj.",
        "definition": "Anticipating and making ready for future wants or emergencies."
    },
    {
        "word": "providential",
        "partOfSpeech": "adj.",
        "definition": "Effected by divine guidance."
    },
    {
        "word": "provincial",
        "partOfSpeech": "adj.",
        "definition": "Uncultured in thought and manner."
    },
    {
        "word": "proviso",
        "partOfSpeech": "n.",
        "definition": "A clause in a contract, will, etc., by which its operation is rendered conditional."
    },
    {
        "word": "provocation",
        "partOfSpeech": "n.",
        "definition": "An action or mode of conduct that excites resentment."
    },
    {
        "word": "prowess",
        "partOfSpeech": "n.",
        "definition": "Strength, skill, and intrepidity in battle."
    },
    {
        "word": "proximately",
        "partOfSpeech": "adv.",
        "definition": "Immediately."
    },
    {
        "word": "proxy",
        "partOfSpeech": "n.",
        "definition": "A person who is empowered by another to represent him or her in a given matter."
    },
    {
        "word": "prudence",
        "partOfSpeech": "n.",
        "definition": "Caution."
    },
    {
        "word": "prudential",
        "partOfSpeech": "adj.",
        "definition": "Proceeding or marked by caution."
    },
    {
        "word": "prudery",
        "partOfSpeech": "n.",
        "definition": "An undue display of modesty or delicacy."
    },
    {
        "word": "prurient",
        "partOfSpeech": "adj.",
        "definition": "Inclined to lascivious thoughts and desires."
    },
    {
        "word": "pseudapostle",
        "partOfSpeech": "n.",
        "definition": "A pretended or false apostle."
    },
    {
        "word": "pseudonym",
        "partOfSpeech": "n.",
        "definition": "A fictitious name, especially when assumed by a writer."
    },
    {
        "word": "pseudonymity",
        "partOfSpeech": "n.",
        "definition": "The state or character of using a fictitious name."
    },
    {
        "word": "psychiatry",
        "partOfSpeech": "n.",
        "definition": "The branch of medicine that relates to mental disease."
    },
    {
        "word": "psychic",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the mind or soul."
    },
    {
        "word": "psychopathic",
        "partOfSpeech": "adj.",
        "definition": "Morally irresponsible."
    },
    {
        "word": "psychotherapy",
        "partOfSpeech": "n.",
        "definition": "The treatment of mental disease."
    },
    {
        "word": "pudgy",
        "partOfSpeech": "adj.",
        "definition": "Small and fat."
    },
    {
        "word": "puerile",
        "partOfSpeech": "adj.",
        "definition": "Childish."
    },
    {
        "word": "pugnacious",
        "partOfSpeech": "adj.",
        "definition": "Quarrelsome."
    },
    {
        "word": "puissant",
        "partOfSpeech": "adj.",
        "definition": "Possessing strength."
    },
    {
        "word": "pulmonary",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the lungs."
    },
    {
        "word": "punctilious",
        "partOfSpeech": "adj.",
        "definition": "Strictly observant of the rules or forms prescribed by law or custom."
    },
    {
        "word": "punctual",
        "partOfSpeech": "adj.",
        "definition": "Observant and exact in points of time."
    },
    {
        "word": "pungent",
        "partOfSpeech": "adj.",
        "definition": "Affecting the sense of smell."
    },
    {
        "word": "pungency",
        "partOfSpeech": "n.",
        "definition": "The quality of affecting the sense of smell."
    },
    {
        "word": "punitive",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to punishment."
    },
    {
        "word": "pupilage",
        "partOfSpeech": "n.",
        "definition": "The state or period of being a student."
    },
    {
        "word": "purgatory",
        "partOfSpeech": "n.",
        "definition": "An intermediate state where souls are made fit for paradise or heaven by expiatory suffering."
    },
    {
        "word": "purl",
        "partOfSpeech": "v.",
        "definition": "To cause to whirl, as in an eddy."
    },
    {
        "word": "purloin",
        "partOfSpeech": "v.",
        "definition": "To steal."
    },
    {
        "word": "purport",
        "partOfSpeech": "n.",
        "definition": "Intent."
    },
    {
        "word": "purveyor",
        "partOfSpeech": "n.",
        "definition": "one who supplies"
    },
    {
        "word": "pusillanimous",
        "partOfSpeech": "adj.",
        "definition": "Without spirit or bravery."
    },
    {
        "word": "putrescent",
        "partOfSpeech": "adj.",
        "definition": "Undergoing decomposition of animal or vegetable matter accompanied by fetid odors."
    },
    {
        "word": "pyre",
        "partOfSpeech": "n.",
        "definition": "A heap of combustibles arranged for burning a dead body."
    },
    {
        "word": "pyromania",
        "partOfSpeech": "n.",
        "definition": "An insane propensity to set things on fire."
    },
    {
        "word": "pyrotechnic",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to fireworks or their manufacture."
    },
    {
        "word": "pyx",
        "partOfSpeech": "n.",
        "definition": "A vessel or casket, usually of precious metal, in which the host is preserved."
    },
    {
        "word": "quackery",
        "partOfSpeech": "n.",
        "definition": "Charlatanry"
    },
    {
        "word": "quadrate",
        "partOfSpeech": "v.",
        "definition": "To divide into quarters."
    },
    {
        "word": "quadruple",
        "partOfSpeech": "v.",
        "definition": "To multiply by four."
    },
    {
        "word": "qualification",
        "partOfSpeech": "n.",
        "definition": "A requisite for an employment, position, right, or privilege."
    },
    {
        "word": "qualify",
        "partOfSpeech": "v.",
        "definition": "To endow or furnish with requisite ability, character, knowledge, skill, or possessions."
    },
    {
        "word": "qualm",
        "partOfSpeech": "n.",
        "definition": "A fit of nausea."
    },
    {
        "word": "quandary",
        "partOfSpeech": "n.",
        "definition": "A puzzling predicament."
    },
    {
        "word": "quantity",
        "partOfSpeech": "n.",
        "definition": "Magnitude."
    },
    {
        "word": "quarantine",
        "partOfSpeech": "n.",
        "definition": "The enforced isolation of any person or place infected with contagious disease."
    },
    {
        "word": "quarrelsome",
        "partOfSpeech": "adj.",
        "definition": "Irascible."
    },
    {
        "word": "quarter",
        "partOfSpeech": "n.",
        "definition": "One of four equal parts into which anything is or may be divided."
    },
    {
        "word": "quarterly",
        "partOfSpeech": "adj.",
        "definition": "Occurring or made at intervals of three months."
    },
    {
        "word": "quartet",
        "partOfSpeech": "n.",
        "definition": "A composition for four voices or four instruments."
    },
    {
        "word": "quarto",
        "partOfSpeech": "n.",
        "definition": "An eight-page newspaper of any size."
    },
    {
        "word": "quay",
        "partOfSpeech": "n.",
        "definition": "A wharf or artificial landing-place on the shore of a harbor or projecting into it."
    },
    {
        "word": "querulous",
        "partOfSpeech": "adj.",
        "definition": "Habitually complaining."
    },
    {
        "word": "query",
        "partOfSpeech": "v.",
        "definition": "To make inquiry."
    },
    {
        "word": "queue",
        "partOfSpeech": "n.",
        "definition": "A file of persons waiting in order of their arrival, as for admittance."
    },
    {
        "word": "quibble",
        "partOfSpeech": "n.",
        "definition": "An utterly trivial distinction or objection."
    },
    {
        "word": "quiescence",
        "partOfSpeech": "n.",
        "definition": "Quiet."
    },
    {
        "word": "quiescent",
        "partOfSpeech": "adj.",
        "definition": "Being in a state of repose or inaction."
    },
    {
        "word": "quiet",
        "partOfSpeech": "adj.",
        "definition": "Making no noise."
    },
    {
        "word": "quietus",
        "partOfSpeech": "n.",
        "definition": "A silencing, suppressing, or ending."
    },
    {
        "word": "quintessence",
        "partOfSpeech": "n.",
        "definition": "The most essential part of anything."
    },
    {
        "word": "quintet",
        "partOfSpeech": "n.",
        "definition": "Musical composition arranged for five voices or instruments."
    },
    {
        "word": "quite",
        "partOfSpeech": "adv.",
        "definition": "Fully."
    },
    {
        "word": "Quixotic",
        "partOfSpeech": "adj.",
        "definition": "Chivalrous or romantic to a ridiculous or extravagant degree."
    },
    {
        "word": "rabid",
        "partOfSpeech": "adj.",
        "definition": "Affected with rabies or hydrophobia."
    },
    {
        "word": "racy",
        "partOfSpeech": "adj.",
        "definition": "Exciting or exhilarating to the mind."
    },
    {
        "word": "radiance",
        "partOfSpeech": "n.",
        "definition": "Brilliant or sparkling luster."
    },
    {
        "word": "radiate",
        "partOfSpeech": "v.",
        "definition": "To extend in all directions, as from a source or focus."
    },
    {
        "word": "radical",
        "partOfSpeech": "n.",
        "definition": "One who holds extreme views or advocates extreme measures."
    },
    {
        "word": "radix",
        "partOfSpeech": "n.",
        "definition": "That from or on which something is developed."
    },
    {
        "word": "raillery",
        "partOfSpeech": "n.",
        "definition": "Good-humored satire."
    },
    {
        "word": "ramify",
        "partOfSpeech": "v.",
        "definition": "To divide or subdivide into branches or subdivisions."
    },
    {
        "word": "ramose",
        "partOfSpeech": "adj.",
        "definition": "Branch-like."
    },
    {
        "word": "rampant",
        "partOfSpeech": "adj.",
        "definition": "Growing, climbing, or running without check or restraint."
    },
    {
        "word": "rampart",
        "partOfSpeech": "n.",
        "definition": "A bulwark or construction to oppose assault or hostile entry."
    },
    {
        "word": "rancor",
        "partOfSpeech": "n.",
        "definition": "Malice."
    },
    {
        "word": "rankle",
        "partOfSpeech": "v.",
        "definition": "To produce irritation or festering."
    },
    {
        "word": "rapacious",
        "partOfSpeech": "adj.",
        "definition": "Disposed to seize by violence or by unlawful or greedy methods."
    },
    {
        "word": "rapid",
        "partOfSpeech": "adj.",
        "definition": "Having great speed."
    },
    {
        "word": "rapine",
        "partOfSpeech": "n.",
        "definition": "The act of seizing and carrying off property by superior force, as in war."
    },
    {
        "word": "rapt",
        "partOfSpeech": "adj.",
        "definition": "Enraptured."
    },
    {
        "word": "raptorial",
        "partOfSpeech": "adj.",
        "definition": "Seizing and devouring living prey."
    },
    {
        "word": "ration",
        "partOfSpeech": "v.",
        "definition": "To provide with a fixed allowance or portion, especially of food."
    },
    {
        "word": "rationalism",
        "partOfSpeech": "n.",
        "definition": "The formation of opinions by relying upon reason alone, independently of authority."
    },
    {
        "word": "raucous",
        "partOfSpeech": "adj.",
        "definition": "Harsh."
    },
    {
        "word": "ravage",
        "partOfSpeech": "v.",
        "definition": "To lay waste by pillage, rapine, devouring, or other destructive methods."
    },
    {
        "word": "ravenous",
        "partOfSpeech": "adj.",
        "definition": "Furiously voracious or hungry."
    },
    {
        "word": "ravine",
        "partOfSpeech": "n.",
        "definition": "A deep gorge or hollow, especially one worn by a stream or flow of water."
    },
    {
        "word": "reaction",
        "partOfSpeech": "n.",
        "definition": "Tendency towards a former, or opposite state of things, as after reform, revolution, or inflation."
    },
    {
        "word": "reactionary",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to, of the nature of, causing, or favoring reaction."
    },
    {
        "word": "readily",
        "partOfSpeech": "adv.",
        "definition": "Without objection or reluctance."
    },
    {
        "word": "readjust",
        "partOfSpeech": "v.",
        "definition": "To put in order after disarrangement."
    },
    {
        "word": "ready",
        "partOfSpeech": "adj.",
        "definition": "In a state of preparedness for any given purpose or occasion."
    },
    {
        "word": "realism",
        "partOfSpeech": "n.",
        "definition": "The principle and practice of depicting persons and scenes as they are believed really to exist."
    },
    {
        "word": "rearrange",
        "partOfSpeech": "v.",
        "definition": "To arrange again or in a different order."
    },
    {
        "word": "reassure",
        "partOfSpeech": "v.",
        "definition": "To give new confidence."
    },
    {
        "word": "rebellious",
        "partOfSpeech": "adj.",
        "definition": "Insubordinate."
    },
    {
        "word": "rebuff",
        "partOfSpeech": "n.",
        "definition": "A peremptory or unexpected rejection of advances or approaches."
    },
    {
        "word": "rebuild",
        "partOfSpeech": "v.",
        "definition": "To build again or anew."
    },
    {
        "word": "rebut",
        "partOfSpeech": "v.",
        "definition": "To oppose by argument or a sufficient answer."
    },
    {
        "word": "recant",
        "partOfSpeech": "v.",
        "definition": "To withdraw formally one's belief (in something previously believed or maintained)."
    },
    {
        "word": "recapitulate",
        "partOfSpeech": "v.",
        "definition": "To repeat again the principal points of."
    },
    {
        "word": "recapture",
        "partOfSpeech": "v.",
        "definition": "To capture again."
    },
    {
        "word": "recede",
        "partOfSpeech": "v.",
        "definition": "To move back or away."
    },
    {
        "word": "receivable",
        "partOfSpeech": "adj.",
        "definition": "Capable of being or fit to be received - often money."
    },
    {
        "word": "receptive",
        "partOfSpeech": "adj.",
        "definition": "Having the capacity, quality, or ability of receiving, as truths or impressions."
    },
    {
        "word": "recessive",
        "partOfSpeech": "adj.",
        "definition": "Having a tendency to go back."
    },
    {
        "word": "recidivist",
        "partOfSpeech": "n.",
        "definition": "A confirmed criminal."
    },
    {
        "word": "reciprocal",
        "partOfSpeech": "adj.",
        "definition": "Mutually interchangeable or convertible."
    },
    {
        "word": "reciprocate",
        "partOfSpeech": "v.",
        "definition": "To give and take mutually."
    },
    {
        "word": "reciprocity",
        "partOfSpeech": "n.",
        "definition": "Equal mutual rights and benefits granted and enjoyed."
    },
    {
        "word": "recitation",
        "partOfSpeech": "n.",
        "definition": "The act of reciting or repeating, especially in public and from memory."
    },
    {
        "word": "reck",
        "partOfSpeech": "v.",
        "definition": "To have a care or thought for."
    },
    {
        "word": "reckless",
        "partOfSpeech": "adj.",
        "definition": "Foolishly headless of danger."
    },
    {
        "word": "reclaim",
        "partOfSpeech": "v.",
        "definition": "To demand or to obtain the return or restoration of."
    },
    {
        "word": "recline",
        "partOfSpeech": "v.",
        "definition": "To cause to assume a leaning or recumbent attitude or position."
    },
    {
        "word": "recluse",
        "partOfSpeech": "n.",
        "definition": "One who lives in retirement or seclusion."
    },
    {
        "word": "reclusory",
        "partOfSpeech": "n.",
        "definition": "A hermitage."
    },
    {
        "word": "recognizance",
        "partOfSpeech": "n.",
        "definition": "An acknowledgment entered into before a court with condition to do some particular act."
    },
    {
        "word": "recognize",
        "partOfSpeech": "v.",
        "definition": "To recall the identity of (a person or thing)."
    },
    {
        "word": "recoil",
        "partOfSpeech": "v.",
        "definition": "To start back as in dismay, loathing, or dread."
    },
    {
        "word": "recollect",
        "partOfSpeech": "v.",
        "definition": "To recall the knowledge of."
    },
    {
        "word": "reconcilable",
        "partOfSpeech": "adj.",
        "definition": "Capable of being adjusted or harmonized."
    },
    {
        "word": "reconnoiter",
        "partOfSpeech": "v.",
        "definition": "To make a preliminary examination of for military, surveying, or geological purposes."
    },
    {
        "word": "reconsider",
        "partOfSpeech": "v.",
        "definition": "To review with care, especially with a view to a reversal of previous action."
    },
    {
        "word": "reconstruct",
        "partOfSpeech": "v.",
        "definition": "To rebuild."
    },
    {
        "word": "recourse",
        "partOfSpeech": "n.",
        "definition": "Resort to or application for help in exigency or trouble."
    },
    {
        "word": "recover",
        "partOfSpeech": "v.",
        "definition": "To regain."
    },
    {
        "word": "recreant",
        "partOfSpeech": "n.",
        "definition": "A cowardly or faithless person."
    },
    {
        "word": "recreate",
        "partOfSpeech": "v.",
        "definition": "To refresh after labor."
    },
    {
        "word": "recrudescence",
        "partOfSpeech": "n.",
        "definition": "The state of becoming raw or sore again."
    },
    {
        "word": "recrudescent",
        "partOfSpeech": "adj.",
        "definition": "Becoming raw or sore again."
    },
    {
        "word": "recruit",
        "partOfSpeech": "v.",
        "definition": "To enlist men for military or naval service."
    },
    {
        "word": "rectify",
        "partOfSpeech": "v.",
        "definition": "To correct."
    },
    {
        "word": "rectitude",
        "partOfSpeech": "n.",
        "definition": "The quality of being upright in principles and conduct."
    },
    {
        "word": "recuperate",
        "partOfSpeech": "v.",
        "definition": "To recover."
    },
    {
        "word": "recur",
        "partOfSpeech": "v.",
        "definition": "To happen again or repeatedly, especially at regular intervals."
    },
    {
        "word": "recure",
        "partOfSpeech": "v.",
        "definition": "To cure again."
    },
    {
        "word": "recurrent",
        "partOfSpeech": "adj.",
        "definition": "Returning from time to time, especially at regular or stated intervals."
    },
    {
        "word": "redemption",
        "partOfSpeech": "n.",
        "definition": "The recovery of what is mortgaged or pledged, by paying the debt."
    },
    {
        "word": "redolent",
        "partOfSpeech": "adj.",
        "definition": "Smelling sweet and agreeable."
    },
    {
        "word": "redolence",
        "partOfSpeech": "n.",
        "definition": "Smelling sweet and agreeable."
    },
    {
        "word": "redoubtable",
        "partOfSpeech": "adj.",
        "definition": "Formidable."
    },
    {
        "word": "redound",
        "partOfSpeech": "n.",
        "definition": "Rebound."
    },
    {
        "word": "redress",
        "partOfSpeech": "v.",
        "definition": "To set right, as a wrong by compensation or the punishment of the wrong-doer."
    },
    {
        "word": "reducible",
        "partOfSpeech": "adj.",
        "definition": "That may be reduced."
    },
    {
        "word": "redundance",
        "partOfSpeech": "n.",
        "definition": "Excess."
    },
    {
        "word": "redundant",
        "partOfSpeech": "adj.",
        "definition": "Constituting an excess."
    },
    {
        "word": "reestablish",
        "partOfSpeech": "v.",
        "definition": "To restore."
    },
    {
        "word": "refer",
        "partOfSpeech": "v.",
        "definition": "To direct or send for information or other purpose."
    },
    {
        "word": "referrer",
        "partOfSpeech": "n.",
        "definition": "One who refers."
    },
    {
        "word": "referable",
        "partOfSpeech": "adj.",
        "definition": "Ascribable."
    },
    {
        "word": "referee",
        "partOfSpeech": "n.",
        "definition": "An umpire."
    },
    {
        "word": "refinery",
        "partOfSpeech": "n.",
        "definition": "A place where some crude material, as sugar or petroleum, is purified."
    },
    {
        "word": "reflectible",
        "partOfSpeech": "adj.",
        "definition": "Capable of being turned back."
    },
    {
        "word": "reflection",
        "partOfSpeech": "n.",
        "definition": "The throwing off or back of light, heat, sound, or any form of energy that travels in waves."
    },
    {
        "word": "reflector",
        "partOfSpeech": "n.",
        "definition": "A mirror, as of metal, for reflecting light, heat, or sound in a particular direction."
    },
    {
        "word": "reflexible",
        "partOfSpeech": "adj.",
        "definition": "Capable of being reflected."
    },
    {
        "word": "reform",
        "partOfSpeech": "n.",
        "definition": "Change for the better."
    },
    {
        "word": "reformer",
        "partOfSpeech": "n.",
        "definition": "One who carries out a reform."
    },
    {
        "word": "refract",
        "partOfSpeech": "v.",
        "definition": "To bend or turn from a direct course."
    },
    {
        "word": "refractory",
        "partOfSpeech": "adj.",
        "definition": "Not amenable to control."
    },
    {
        "word": "refragable",
        "partOfSpeech": "adj.",
        "definition": "Capable of being refuted."
    },
    {
        "word": "refringency",
        "partOfSpeech": "n.",
        "definition": "Power to refract."
    },
    {
        "word": "refringent",
        "partOfSpeech": "adj.",
        "definition": "Having the power to refract."
    },
    {
        "word": "refusal",
        "partOfSpeech": "n.",
        "definition": "Denial of what is asked."
    },
    {
        "word": "refute",
        "partOfSpeech": "v.",
        "definition": "To prove to be wrong."
    },
    {
        "word": "regale",
        "partOfSpeech": "v.",
        "definition": "To give unusual pleasure."
    },
    {
        "word": "regalia",
        "partOfSpeech": "n.",
        "definition": "pl. The emblems of royalty."
    },
    {
        "word": "regality",
        "partOfSpeech": "n.",
        "definition": "Royalty."
    },
    {
        "word": "regenerate",
        "partOfSpeech": "v.",
        "definition": "To reproduce."
    },
    {
        "word": "regent",
        "partOfSpeech": "n.",
        "definition": "One who is lawfully deputized to administer the government for the time being in the name of the ruler."
    },
    {
        "word": "regicide",
        "partOfSpeech": "n.",
        "definition": "The killing of a king or sovereign."
    },
    {
        "word": "regime",
        "partOfSpeech": "n.",
        "definition": "Particular conduct or administration of affairs. regimen n . A systematized order or course of living with reference to food, clothing and personal habits."
    },
    {
        "word": "regiment",
        "partOfSpeech": "n.",
        "definition": "A body of soldiers."
    },
    {
        "word": "regnant",
        "partOfSpeech": "adj.",
        "definition": "Exercising royal authority in one's own right."
    },
    {
        "word": "regress",
        "partOfSpeech": "v.",
        "definition": "To return to a former place or condition."
    },
    {
        "word": "regretful",
        "partOfSpeech": "adj.",
        "definition": "Feeling, expressive of, or full of regret."
    },
    {
        "word": "rehabilitate",
        "partOfSpeech": "v.",
        "definition": "To restore to a former status, capacity, right rank, or privilege."
    },
    {
        "word": "reign",
        "partOfSpeech": "v.",
        "definition": "To hold and exercise sovereign power."
    },
    {
        "word": "reimburse",
        "partOfSpeech": "v.",
        "definition": "To pay back as an equivalent of what has been expended."
    },
    {
        "word": "rein",
        "partOfSpeech": "n.",
        "definition": "A step attached to the bit for controlling a horse or other draft-animal."
    },
    {
        "word": "reinstate",
        "partOfSpeech": "v.",
        "definition": "To restore to a former state, station, or authority."
    },
    {
        "word": "reiterate",
        "partOfSpeech": "v.",
        "definition": "To say or do again and again."
    },
    {
        "word": "rejoin",
        "partOfSpeech": "v.",
        "definition": "To reunite after separation."
    },
    {
        "word": "rejuvenate",
        "partOfSpeech": "v.",
        "definition": "To restore to youth."
    },
    {
        "word": "rejuvenescence",
        "partOfSpeech": "n.",
        "definition": "A renewal of youth."
    },
    {
        "word": "relapse",
        "partOfSpeech": "v.",
        "definition": "To suffer a return of a disease after partial recovery."
    },
    {
        "word": "relegate",
        "partOfSpeech": "v.",
        "definition": "To send off or consign, as to an obscure position or remote destination."
    },
    {
        "word": "relent",
        "partOfSpeech": "v.",
        "definition": "To yield."
    },
    {
        "word": "relevant",
        "partOfSpeech": "adj.",
        "definition": "Bearing upon the matter in hand."
    },
    {
        "word": "reliance",
        "partOfSpeech": "n.",
        "definition": "Dependence."
    },
    {
        "word": "reliant",
        "partOfSpeech": "adj.",
        "definition": "Having confidence."
    },
    {
        "word": "relinquish",
        "partOfSpeech": "v.",
        "definition": "To give up using or having."
    },
    {
        "word": "reliquary",
        "partOfSpeech": "n.",
        "definition": "A casket, coffer, or repository in which relics are kept."
    },
    {
        "word": "relish",
        "partOfSpeech": "v.",
        "definition": "To like the taste or savor of."
    },
    {
        "word": "reluctance",
        "partOfSpeech": "n.",
        "definition": "Unwillingness."
    },
    {
        "word": "reluctant",
        "partOfSpeech": "adj.",
        "definition": "Unwilling."
    },
    {
        "word": "remembrance",
        "partOfSpeech": "n.",
        "definition": "Recollection."
    },
    {
        "word": "reminiscence",
        "partOfSpeech": "n.",
        "definition": "The calling to mind of incidents within the range of personal knowledge or experience."
    },
    {
        "word": "reminiscent",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the recollection of matters of personal interest."
    },
    {
        "word": "remiss",
        "partOfSpeech": "adj.",
        "definition": "Negligent."
    },
    {
        "word": "remission",
        "partOfSpeech": "n.",
        "definition": "Temporary diminution of a disease."
    },
    {
        "word": "remodel",
        "partOfSpeech": "v.",
        "definition": "Reconstruct."
    },
    {
        "word": "remonstrance",
        "partOfSpeech": "n.",
        "definition": "Reproof."
    },
    {
        "word": "remonstrant",
        "partOfSpeech": "adj.",
        "definition": "Having the character of a reproof."
    },
    {
        "word": "remonstrate",
        "partOfSpeech": "v.",
        "definition": "To present a verbal or written protest to those who have power to right or prevent a wrong."
    },
    {
        "word": "remunerate",
        "partOfSpeech": "v.",
        "definition": "To pay or pay for."
    },
    {
        "word": "remuneration",
        "partOfSpeech": "n.",
        "definition": "Compensation."
    },
    {
        "word": "Renaissance",
        "partOfSpeech": "n.",
        "definition": "The revival of letters, and then of art, which marks the transition from medieval to modern time."
    },
    {
        "word": "rendezvous",
        "partOfSpeech": "n.",
        "definition": "A prearranged place of meeting."
    },
    {
        "word": "rendition",
        "partOfSpeech": "n.",
        "definition": "Interpretation."
    },
    {
        "word": "renovate",
        "partOfSpeech": "v.",
        "definition": "To restore after deterioration, as a building."
    },
    {
        "word": "renunciation",
        "partOfSpeech": "n.",
        "definition": "An explicit disclaimer of a right or privilege."
    },
    {
        "word": "reorganize",
        "partOfSpeech": "v.",
        "definition": "To change to a more satisfactory form of organization."
    },
    {
        "word": "reparable",
        "partOfSpeech": "adj.",
        "definition": "Capable of repair."
    },
    {
        "word": "reparation",
        "partOfSpeech": "n.",
        "definition": "The act of making amends, as for an injury, loss, or wrong."
    },
    {
        "word": "repartee",
        "partOfSpeech": "n.",
        "definition": "A ready, witty, or apt reply."
    },
    {
        "word": "repeal",
        "partOfSpeech": "v.",
        "definition": "To render of no further effect."
    },
    {
        "word": "repel",
        "partOfSpeech": "v.",
        "definition": "To force or keep back in a manner, physically or mentally."
    },
    {
        "word": "repellent",
        "partOfSpeech": "adj.",
        "definition": "Having power to force back in a manner, physically or mentally."
    },
    {
        "word": "repentance",
        "partOfSpeech": "n.",
        "definition": "Sorrow for something done or left undone, with desire to make things right by undoing the wrong."
    },
    {
        "word": "repertory",
        "partOfSpeech": "n.",
        "definition": "A place where things are stored or gathered together."
    },
    {
        "word": "repetition",
        "partOfSpeech": "n.",
        "definition": "The act of repeating."
    },
    {
        "word": "repine",
        "partOfSpeech": "v.",
        "definition": "To indulge in fretfulness and faultfinding."
    },
    {
        "word": "replenish",
        "partOfSpeech": "v.",
        "definition": "To fill again, as something that has been emptied."
    },
    {
        "word": "replete",
        "partOfSpeech": "adj.",
        "definition": "Full to the uttermost."
    },
    {
        "word": "replica",
        "partOfSpeech": "n.",
        "definition": "A duplicate executed by the artist himself, and regarded, equally with the first, as an original."
    },
    {
        "word": "repository",
        "partOfSpeech": "n.",
        "definition": "A place in which goods are stored."
    },
    {
        "word": "reprehend",
        "partOfSpeech": "v.",
        "definition": "To find fault with."
    },
    {
        "word": "reprehensible",
        "partOfSpeech": "adj.",
        "definition": "Censurable."
    },
    {
        "word": "reprehension",
        "partOfSpeech": "n.",
        "definition": "Expression of blame."
    },
    {
        "word": "repress",
        "partOfSpeech": "v.",
        "definition": "To keep under restraint or control."
    },
    {
        "word": "repressible",
        "partOfSpeech": "adj.",
        "definition": "Able to be kept under restraint or control."
    },
    {
        "word": "reprieve",
        "partOfSpeech": "v.",
        "definition": "To grant a respite from punishment to."
    },
    {
        "word": "reprimand",
        "partOfSpeech": "v.",
        "definition": "To chide or rebuke for a fault."
    },
    {
        "word": "reprisal",
        "partOfSpeech": "n.",
        "definition": "Any infliction or act by way of retaliation on an enemy."
    },
    {
        "word": "reprobate",
        "partOfSpeech": "n.",
        "definition": "One abandoned to depravity and sin."
    },
    {
        "word": "reproduce",
        "partOfSpeech": "v.",
        "definition": "To make a copy of."
    },
    {
        "word": "reproduction",
        "partOfSpeech": "n.",
        "definition": "The process by which an animal or plant gives rise to another of its kind."
    },
    {
        "word": "reproof",
        "partOfSpeech": "n.",
        "definition": "An expression of disapproval or blame personally addressed to one censured."
    },
    {
        "word": "repudiate",
        "partOfSpeech": "v.",
        "definition": "To refuse to have anything to do with."
    },
    {
        "word": "repugnance",
        "partOfSpeech": "n.",
        "definition": "Thorough dislike."
    },
    {
        "word": "repugnant",
        "partOfSpeech": "adj.",
        "definition": "Offensive to taste and feeling."
    },
    {
        "word": "repulse",
        "partOfSpeech": "n.",
        "definition": "The act of beating or driving back, as an attacking or advancing enemy."
    },
    {
        "word": "repulsive",
        "partOfSpeech": "adj.",
        "definition": "Grossly offensive."
    },
    {
        "word": "repute",
        "partOfSpeech": "v.",
        "definition": "To hold in general opinion."
    },
    {
        "word": "requiem",
        "partOfSpeech": "n.",
        "definition": "A solemn mass sung for the repose of the souls of the dead."
    },
    {
        "word": "requisite",
        "partOfSpeech": "adj.",
        "definition": "Necessary."
    },
    {
        "word": "requital",
        "partOfSpeech": "n.",
        "definition": "Adequate return for good or ill."
    },
    {
        "word": "requite",
        "partOfSpeech": "v.",
        "definition": "To repay either good or evil to, as to a person."
    },
    {
        "word": "rescind",
        "partOfSpeech": "v.",
        "definition": "To make void, as an act, by the enacting authority or a superior authority."
    },
    {
        "word": "reseat",
        "partOfSpeech": "v.",
        "definition": "To place in position of office again."
    },
    {
        "word": "resemblance",
        "partOfSpeech": "n.",
        "definition": "Similarity in quality or form."
    },
    {
        "word": "resent",
        "partOfSpeech": "v.",
        "definition": "To be indignant at, as an injury or insult."
    },
    {
        "word": "reservoir",
        "partOfSpeech": "n.",
        "definition": "A receptacle where a quantity of some material, especially of a liquid or gas, may be kept."
    },
    {
        "word": "residue",
        "partOfSpeech": "n.",
        "definition": "A remainder or surplus after a part has been separated or otherwise treated."
    },
    {
        "word": "resilience",
        "partOfSpeech": "n.",
        "definition": "The power of springing back to a former position"
    },
    {
        "word": "resilient",
        "partOfSpeech": "adj.",
        "definition": "Having the quality of springing back to a former position."
    },
    {
        "word": "resistance",
        "partOfSpeech": "n.",
        "definition": "The exertion of opposite effort or effect."
    },
    {
        "word": "resistant",
        "partOfSpeech": "adj.",
        "definition": "Offering or tending to produce resistance."
    },
    {
        "word": "resistive",
        "partOfSpeech": "adj.",
        "definition": "Having or exercising the power of resistance."
    },
    {
        "word": "resistless",
        "partOfSpeech": "adj.",
        "definition": "Powerless."
    },
    {
        "word": "resonance",
        "partOfSpeech": "n.",
        "definition": "The quality of being able to reinforce sound by sympathetic vibrations."
    },
    {
        "word": "resonance",
        "partOfSpeech": "adj.",
        "definition": "Able to reinforce sound by sympathetic vibrations."
    },
    {
        "word": "resonate",
        "partOfSpeech": "v.",
        "definition": "To have or produce resonance."
    },
    {
        "word": "resource",
        "partOfSpeech": "n.",
        "definition": "That which is restored to, relied upon, or made available for aid or support."
    },
    {
        "word": "respite",
        "partOfSpeech": "n.",
        "definition": "Interval of rest."
    },
    {
        "word": "resplendent",
        "partOfSpeech": "adj.",
        "definition": "Very bright."
    },
    {
        "word": "respondent",
        "partOfSpeech": "adj.",
        "definition": "Answering."
    },
    {
        "word": "restitution",
        "partOfSpeech": "n.",
        "definition": "Restoration of anything to the one to whom it properly belongs."
    },
    {
        "word": "resumption",
        "partOfSpeech": "n.",
        "definition": "The act of taking back, or taking again."
    },
    {
        "word": "resurgent",
        "partOfSpeech": "adj.",
        "definition": "Surging back or again."
    },
    {
        "word": "resurrection",
        "partOfSpeech": "n.",
        "definition": "A return from death to life"
    },
    {
        "word": "resuscitate",
        "partOfSpeech": "v.",
        "definition": "To restore from apparent death."
    },
    {
        "word": "retaliate",
        "partOfSpeech": "v.",
        "definition": "To repay evil with a similar evil."
    },
    {
        "word": "retch",
        "partOfSpeech": "v.",
        "definition": "To make an effort to vomit."
    },
    {
        "word": "retention",
        "partOfSpeech": "n.",
        "definition": "The keeping of a thing within one's power or possession."
    },
    {
        "word": "reticence",
        "partOfSpeech": "n.",
        "definition": "The quality of habitually keeping silent or being reserved in utterance."
    },
    {
        "word": "reticent",
        "partOfSpeech": "adj.",
        "definition": "Habitually keeping silent or being reserved in utterance."
    },
    {
        "word": "retinue",
        "partOfSpeech": "n.",
        "definition": "The body of persons who attend a person of importance in travel or public appearance."
    },
    {
        "word": "retort",
        "partOfSpeech": "n.",
        "definition": "A retaliatory speech."
    },
    {
        "word": "retouch",
        "partOfSpeech": "v.",
        "definition": "To modify the details of."
    },
    {
        "word": "retrace",
        "partOfSpeech": "v.",
        "definition": "To follow backward or toward the place of beginning, as a track or marking."
    },
    {
        "word": "retract",
        "partOfSpeech": "v.",
        "definition": "To recall or take back (something that one has said)."
    },
    {
        "word": "retrench",
        "partOfSpeech": "v.",
        "definition": "To cut down or reduce in extent or quantity."
    },
    {
        "word": "retrieve",
        "partOfSpeech": "v.",
        "definition": "To recover something by searching."
    },
    {
        "word": "retroactive",
        "partOfSpeech": "adj.",
        "definition": "Operative on, affecting, or having reference to past events, transactions, responsibilities."
    },
    {
        "word": "retrograde",
        "partOfSpeech": "v.",
        "definition": "To cause to deteriorate or to move backward."
    },
    {
        "word": "retrogression",
        "partOfSpeech": "n.",
        "definition": "A going or moving backward or in a reverse direction."
    },
    {
        "word": "retrospect",
        "partOfSpeech": "n.",
        "definition": "A view or contemplation of something past."
    },
    {
        "word": "retrospective",
        "partOfSpeech": "adj.",
        "definition": "Looking back on the past."
    },
    {
        "word": "reunite",
        "partOfSpeech": "v.",
        "definition": "To unite or join again, as after separation."
    },
    {
        "word": "revelation",
        "partOfSpeech": "n.",
        "definition": "A disclosing, discovering, or making known of what was before secret, private, or unknown."
    },
    {
        "word": "revere",
        "partOfSpeech": "v.",
        "definition": "To regard with worshipful veneration."
    },
    {
        "word": "reverent",
        "partOfSpeech": "adj.",
        "definition": "Humble."
    },
    {
        "word": "reversion",
        "partOfSpeech": "n.",
        "definition": "A return to or toward some former state or condition."
    },
    {
        "word": "revert",
        "partOfSpeech": "v.",
        "definition": "To return, or turn or look back, as toward a former position or the like."
    },
    {
        "word": "revile",
        "partOfSpeech": "v.",
        "definition": "To heap approach or abuse upon."
    },
    {
        "word": "revisal",
        "partOfSpeech": "n.",
        "definition": "Revision."
    },
    {
        "word": "revise",
        "partOfSpeech": "v.",
        "definition": "To examine for the correction of errors, or for the purpose of making changes."
    },
    {
        "word": "revocation",
        "partOfSpeech": "n.",
        "definition": "Repeal."
    },
    {
        "word": "revoke",
        "partOfSpeech": "v.",
        "definition": "To rescind."
    },
    {
        "word": "rhapsody",
        "partOfSpeech": "n.",
        "definition": "Rapt or rapturous utterance."
    },
    {
        "word": "rhetoric",
        "partOfSpeech": "n.",
        "definition": "The art of discourse."
    },
    {
        "word": "rhetorician",
        "partOfSpeech": "n.",
        "definition": "A showy writer or speaker."
    },
    {
        "word": "ribald",
        "partOfSpeech": "adj.",
        "definition": "Indulging in or manifesting coarse indecency or obscenity."
    },
    {
        "word": "riddance",
        "partOfSpeech": "n.",
        "definition": "The act or ridding or delivering from something undesirable."
    },
    {
        "word": "ridicule",
        "partOfSpeech": "n.",
        "definition": "Looks or acts expressing amused contempt."
    },
    {
        "word": "ridiculous",
        "partOfSpeech": "adj.",
        "definition": "Laughable and contemptible."
    },
    {
        "word": "rife",
        "partOfSpeech": "adj.",
        "definition": "Abundant."
    },
    {
        "word": "righteousness",
        "partOfSpeech": "n.",
        "definition": "Rectitude."
    },
    {
        "word": "rightful",
        "partOfSpeech": "adj.",
        "definition": "Conformed to a just claim according to established laws or usage."
    },
    {
        "word": "rigmarole",
        "partOfSpeech": "n.",
        "definition": "Nonsense."
    },
    {
        "word": "rigor",
        "partOfSpeech": "n.",
        "definition": "Inflexibility."
    },
    {
        "word": "rigorous",
        "partOfSpeech": "adj.",
        "definition": "Uncompromising."
    },
    {
        "word": "ripplet",
        "partOfSpeech": "n.",
        "definition": "A small ripple, as of water."
    },
    {
        "word": "risible",
        "partOfSpeech": "adj.",
        "definition": "capable of exciting laughter."
    },
    {
        "word": "rivulet",
        "partOfSpeech": "n.",
        "definition": "A small stream or brook."
    },
    {
        "word": "robust",
        "partOfSpeech": "adj.",
        "definition": "Characterized by great strength or power of endurance."
    },
    {
        "word": "rondo",
        "partOfSpeech": "n.",
        "definition": "A musical composition during which the first part or subject is repeated several times."
    },
    {
        "word": "rookery",
        "partOfSpeech": "n.",
        "definition": "A place where crows congregate to breed."
    },
    {
        "word": "rotary",
        "partOfSpeech": "adj.",
        "definition": "Turning around its axis, like a wheel, or so constructed as to turn thus."
    },
    {
        "word": "rotate",
        "partOfSpeech": "v.",
        "definition": "To cause to turn on or as on its axis, as a wheel."
    },
    {
        "word": "rote",
        "partOfSpeech": "n.",
        "definition": "Repetition of words or sounds as a means of learning them, with slight attention."
    },
    {
        "word": "rotund",
        "partOfSpeech": "adj.",
        "definition": "Round from fullness or plumpness."
    },
    {
        "word": "rudimentary",
        "partOfSpeech": "adj.",
        "definition": "Being in an initial, early, or incomplete stage of development."
    },
    {
        "word": "rue",
        "partOfSpeech": "v.",
        "definition": "To regret extremely."
    },
    {
        "word": "ruffian",
        "partOfSpeech": "adj.",
        "definition": "A lawless or recklessly brutal fellow."
    },
    {
        "word": "ruminant",
        "partOfSpeech": "adj.",
        "definition": "Chewing the cud."
    },
    {
        "word": "ruminate",
        "partOfSpeech": "v.",
        "definition": "To chew over again, as food previously swallowed and regurgitated."
    },
    {
        "word": "rupture",
        "partOfSpeech": "v.",
        "definition": "To separate the parts of by violence."
    },
    {
        "word": "rustic",
        "partOfSpeech": "adj.",
        "definition": "Characteristic of dwelling in the country."
    },
    {
        "word": "ruth",
        "partOfSpeech": "n.",
        "definition": "Sorrow for another's misery."
    },
    {
        "word": "sacrifice",
        "partOfSpeech": "v.",
        "definition": "To make an offering of to deity, especially by presenting on an altar."
    },
    {
        "word": "sacrificial",
        "partOfSpeech": "adj.",
        "definition": "Offering or offered as an atonement for sin."
    },
    {
        "word": "sacrilege",
        "partOfSpeech": "n.",
        "definition": "The act of violating or profaning anything sacred."
    },
    {
        "word": "sacrilegious",
        "partOfSpeech": "adj.",
        "definition": "Impious."
    },
    {
        "word": "safeguard",
        "partOfSpeech": "v.",
        "definition": "To protect."
    },
    {
        "word": "sagacious",
        "partOfSpeech": "adj.",
        "definition": "Able to discern and distinguish with wise perception."
    },
    {
        "word": "salacious",
        "partOfSpeech": "adj.",
        "definition": "Having strong sexual desires."
    },
    {
        "word": "salience",
        "partOfSpeech": "n.",
        "definition": "The condition of standing out distinctly."
    },
    {
        "word": "salient",
        "partOfSpeech": "adj.",
        "definition": "Standing out prominently."
    },
    {
        "word": "saline",
        "partOfSpeech": "adj.",
        "definition": "Constituting or consisting of salt."
    },
    {
        "word": "salutary",
        "partOfSpeech": "adj.",
        "definition": "Beneficial."
    },
    {
        "word": "salutation",
        "partOfSpeech": "n.",
        "definition": "Any form of greeting, hailing, or welcome, whether by word or act."
    },
    {
        "word": "salutatory",
        "partOfSpeech": "n.",
        "definition": "The opening oration at the commencement in American colleges."
    },
    {
        "word": "salvage",
        "partOfSpeech": "n.",
        "definition": "Any act of saving property."
    },
    {
        "word": "salvo",
        "partOfSpeech": "n.",
        "definition": "A salute given by firing all the guns, as at the funeral of an officer."
    },
    {
        "word": "sanctimonious",
        "partOfSpeech": "adj.",
        "definition": "Making an ostentatious display or hypocritical pretense of holiness or piety."
    },
    {
        "word": "sanction",
        "partOfSpeech": "v.",
        "definition": "To approve authoritatively."
    },
    {
        "word": "sanctity",
        "partOfSpeech": "n.",
        "definition": "Holiness."
    },
    {
        "word": "sanguinary",
        "partOfSpeech": "adj.",
        "definition": "Bloody."
    },
    {
        "word": "sanguine",
        "partOfSpeech": "adj.",
        "definition": "Having the color of blood."
    },
    {
        "word": "sanguineous",
        "partOfSpeech": "adj.",
        "definition": "Consisting of blood."
    },
    {
        "word": "sapid",
        "partOfSpeech": "adj.",
        "definition": "Affecting the sense of taste."
    },
    {
        "word": "sapience",
        "partOfSpeech": "n.",
        "definition": "Deep wisdom or knowledge."
    },
    {
        "word": "sapient",
        "partOfSpeech": "adj.",
        "definition": "Possessing wisdom."
    },
    {
        "word": "sapiential",
        "partOfSpeech": "adj.",
        "definition": "Possessing wisdom."
    },
    {
        "word": "saponaceous",
        "partOfSpeech": "adj.",
        "definition": "Having the nature or quality of soap."
    },
    {
        "word": "sarcasm",
        "partOfSpeech": "n.",
        "definition": "Cutting and reproachful language."
    },
    {
        "word": "sarcophagus",
        "partOfSpeech": "n.",
        "definition": "A stone coffin or a chest-like tomb."
    },
    {
        "word": "sardonic",
        "partOfSpeech": "adj.",
        "definition": "Scornfully or bitterly sarcastic."
    },
    {
        "word": "satiate",
        "partOfSpeech": "v.",
        "definition": "To satisfy fully the appetite or desire of."
    },
    {
        "word": "satire",
        "partOfSpeech": "n.",
        "definition": "The employment of sarcasm, irony, or keenness of wit in ridiculing vices."
    },
    {
        "word": "satiric",
        "partOfSpeech": "adj.",
        "definition": "Resembling poetry, in which vice, incapacity ,or corruption is held up to ridicule."
    },
    {
        "word": "satirize",
        "partOfSpeech": "v.",
        "definition": "To treat with sarcasm or derisive wit."
    },
    {
        "word": "satyr",
        "partOfSpeech": "n.",
        "definition": "A very lascivious person."
    },
    {
        "word": "savage",
        "partOfSpeech": "n.",
        "definition": "A wild and uncivilized human being."
    },
    {
        "word": "savor",
        "partOfSpeech": "v.",
        "definition": "To perceive by taste or smell."
    },
    {
        "word": "scabbard",
        "partOfSpeech": "n.",
        "definition": "The sheath of a sword or similar bladed weapon."
    },
    {
        "word": "scarcity",
        "partOfSpeech": "n.",
        "definition": "Insufficiency of supply for needs or ordinary demands."
    },
    {
        "word": "scholarly",
        "partOfSpeech": "adj.",
        "definition": "Characteristic of an erudite person."
    },
    {
        "word": "scholastic",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to education or schools."
    },
    {
        "word": "scintilla",
        "partOfSpeech": "n.",
        "definition": "The faintest ray."
    },
    {
        "word": "scintillate",
        "partOfSpeech": "v.",
        "definition": "To emit or send forth sparks or little flashes of light."
    },
    {
        "word": "scope",
        "partOfSpeech": "n.",
        "definition": "A range of action or view."
    },
    {
        "word": "scoundrel",
        "partOfSpeech": "n.",
        "definition": "A man without principle."
    },
    {
        "word": "scribble",
        "partOfSpeech": "n.",
        "definition": "Hasty, careless writing."
    },
    {
        "word": "scribe",
        "partOfSpeech": "n.",
        "definition": "One who writes or is skilled in writing."
    },
    {
        "word": "script",
        "partOfSpeech": "n.",
        "definition": "Writing or handwriting of the ordinary cursive form."
    },
    {
        "word": "Scriptural",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to, contained in, or warranted by the Holy Scriptures."
    },
    {
        "word": "scruple",
        "partOfSpeech": "n.",
        "definition": "Doubt or uncertainty regarding a question of moral right or duty."
    },
    {
        "word": "scrupulous",
        "partOfSpeech": "adj.",
        "definition": "Cautious in action for fear of doing wrong."
    },
    {
        "word": "scurrilous",
        "partOfSpeech": "adj.",
        "definition": "Grossly indecent or vulgar."
    },
    {
        "word": "scuttle",
        "partOfSpeech": "v.",
        "definition": "To sink (a ship) by making holes in the bottom."
    },
    {
        "word": "scythe",
        "partOfSpeech": "n.",
        "definition": "A long curved blade for mowing, reaping, etc."
    },
    {
        "word": "séance",
        "partOfSpeech": "n.",
        "definition": "A meeting of spirituals for consulting spirits."
    },
    {
        "word": "sear",
        "partOfSpeech": "v.",
        "definition": "To burn on the surface."
    },
    {
        "word": "sebaceous",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to or appearing like fat."
    },
    {
        "word": "secant",
        "partOfSpeech": "adj.",
        "definition": "Cutting, especially into two parts."
    },
    {
        "word": "secede",
        "partOfSpeech": "v.",
        "definition": "To withdraw from union or association, especially from a political or religious body."
    },
    {
        "word": "secession",
        "partOfSpeech": "n.",
        "definition": "Voluntary withdrawal from fellowship, especially from political or religious bodies."
    },
    {
        "word": "seclude",
        "partOfSpeech": "v.",
        "definition": "To place, keep, or withdraw from the companionship of others."
    },
    {
        "word": "seclusion",
        "partOfSpeech": "n.",
        "definition": "Solitude."
    },
    {
        "word": "secondary",
        "partOfSpeech": "adj.",
        "definition": "Less important or effective than that which is primary."
    },
    {
        "word": "secondly",
        "partOfSpeech": "adv.",
        "definition": "In the second place in order or succession."
    },
    {
        "word": "second-rate",
        "partOfSpeech": "adj.",
        "definition": "Second in quality, size, rank, importance, etc."
    },
    {
        "word": "secrecy",
        "partOfSpeech": "n.",
        "definition": "Concealment."
    },
    {
        "word": "secretary",
        "partOfSpeech": "n.",
        "definition": "One who attends to correspondence, keeps records. or does other writing for others."
    },
    {
        "word": "secretive",
        "partOfSpeech": "adj.",
        "definition": "Having a tendency to conceal."
    },
    {
        "word": "sedate",
        "partOfSpeech": "adj.",
        "definition": "Even-tempered."
    },
    {
        "word": "sedentary",
        "partOfSpeech": "adj.",
        "definition": "Involving or requiring much sitting."
    },
    {
        "word": "sediment",
        "partOfSpeech": "n.",
        "definition": "Matter that settles to the bottom of a liquid."
    },
    {
        "word": "sedition",
        "partOfSpeech": "n.",
        "definition": "Conduct directed against public order and the tranquility of the state."
    },
    {
        "word": "seditious",
        "partOfSpeech": "adj.",
        "definition": "Promotive of conduct directed against public order and the tranquility of the state."
    },
    {
        "word": "seduce",
        "partOfSpeech": "v.",
        "definition": "To entice to surrender chastity."
    },
    {
        "word": "sedulous",
        "partOfSpeech": "adj.",
        "definition": "Persevering in effort or endeavor."
    },
    {
        "word": "seer",
        "partOfSpeech": "n.",
        "definition": "A prophet."
    },
    {
        "word": "seethe",
        "partOfSpeech": "v.",
        "definition": "To be violently excited or agitated."
    },
    {
        "word": "seignior",
        "partOfSpeech": "n.",
        "definition": "A title of honor or respectful address, equivalent to sir."
    },
    {
        "word": "seismograph",
        "partOfSpeech": "n.",
        "definition": "An instrument for recording the phenomena of earthquakes."
    },
    {
        "word": "seize",
        "partOfSpeech": "v.",
        "definition": "To catch or take hold of suddenly and forcibly."
    },
    {
        "word": "selective",
        "partOfSpeech": "adj.",
        "definition": "Having the power of choice."
    },
    {
        "word": "self-respect",
        "partOfSpeech": "n.",
        "definition": "Rational self-esteem."
    },
    {
        "word": "semblance",
        "partOfSpeech": "n.",
        "definition": "Outward appearance."
    },
    {
        "word": "semicivilized",
        "partOfSpeech": "adj.",
        "definition": "Half-civilized."
    },
    {
        "word": "semiconscious",
        "partOfSpeech": "adj.",
        "definition": "Partially conscious."
    },
    {
        "word": "semiannual",
        "partOfSpeech": "adj.",
        "definition": "Recurring at intervals of six months."
    },
    {
        "word": "semicircle",
        "partOfSpeech": "n.",
        "definition": "A half-circle."
    },
    {
        "word": "seminar",
        "partOfSpeech": "n.",
        "definition": "Any assemblage of pupils for real research in some specific study under a teacher."
    },
    {
        "word": "seminary",
        "partOfSpeech": "n.",
        "definition": "A special school, as of theology or pedagogics."
    },
    {
        "word": "senile",
        "partOfSpeech": "adj.",
        "definition": "Peculiar to or proceeding from the weakness or infirmity of old age."
    },
    {
        "word": "sensation",
        "partOfSpeech": "n.",
        "definition": "A condition of mind resulting from spiritual or inherent feeling."
    },
    {
        "word": "sense",
        "partOfSpeech": "n.",
        "definition": "The signification conveyed by some word, phrase, or action."
    },
    {
        "word": "sensibility",
        "partOfSpeech": "n.",
        "definition": "Power to perceive or feel."
    },
    {
        "word": "sensitive",
        "partOfSpeech": "adj.",
        "definition": "Easily affected by outside operations or influences."
    },
    {
        "word": "sensorium",
        "partOfSpeech": "n.",
        "definition": "The sensory apparatus."
    },
    {
        "word": "sensual",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the body or the physical senses."
    },
    {
        "word": "sensuous",
        "partOfSpeech": "adj.",
        "definition": "Having a warm appreciation of the beautiful or of the refinements of luxury."
    },
    {
        "word": "sentence",
        "partOfSpeech": "n.",
        "definition": "A related group of words containing a subject and a predicate and expressing a complete thought."
    },
    {
        "word": "sentience",
        "partOfSpeech": "n.",
        "definition": "Capacity for sensation or sense-perception."
    },
    {
        "word": "sentient",
        "partOfSpeech": "adj.",
        "definition": "Possessing the power of sense or sense-perception."
    },
    {
        "word": "sentinel",
        "partOfSpeech": "n.",
        "definition": "Any guard or watch stationed for protection."
    },
    {
        "word": "separable",
        "partOfSpeech": "adj.",
        "definition": "Capable of being disjoined or divided."
    },
    {
        "word": "separate",
        "partOfSpeech": "v.",
        "definition": "To take apart."
    },
    {
        "word": "separatist",
        "partOfSpeech": "n.",
        "definition": "A seceder."
    },
    {
        "word": "septennial",
        "partOfSpeech": "adj.",
        "definition": "Recurring every seven years."
    },
    {
        "word": "sepulcher",
        "partOfSpeech": "n.",
        "definition": "A burial-place."
    },
    {
        "word": "sequacious",
        "partOfSpeech": "adj.",
        "definition": "Ready to be led."
    },
    {
        "word": "sequel",
        "partOfSpeech": "n.",
        "definition": "That which follows in consequence of what has previously happened."
    },
    {
        "word": "sequence",
        "partOfSpeech": "n.",
        "definition": "The order in which a number or persons, things, or events follow one anothe r in space or time."
    },
    {
        "word": "sequent",
        "partOfSpeech": "adj.",
        "definition": "Following in the order of time."
    },
    {
        "word": "sequester",
        "partOfSpeech": "v.",
        "definition": "To cause to withdraw or retire, as from society or public life."
    },
    {
        "word": "sequestrate",
        "partOfSpeech": "v.",
        "definition": "To confiscate."
    },
    {
        "word": "sergeant",
        "partOfSpeech": "n.",
        "definition": "A non-commissioned military officer ranking next above a corporal."
    },
    {
        "word": "sergeant-at-arms",
        "partOfSpeech": "n.",
        "definition": "An executive officer in legislative bodies who enforces the orders of the presiding officer."
    },
    {
        "word": "sergeant-major",
        "partOfSpeech": "n.",
        "definition": "The highest non-commissioned officer in a regiment."
    },
    {
        "word": "service",
        "partOfSpeech": "n.",
        "definition": "Any work done for the benefit of another."
    },
    {
        "word": "serviceable",
        "partOfSpeech": "adj.",
        "definition": "Durable."
    },
    {
        "word": "servitude",
        "partOfSpeech": "n.",
        "definition": "Slavery."
    },
    {
        "word": "severance",
        "partOfSpeech": "n.",
        "definition": "Separation."
    },
    {
        "word": "severely",
        "partOfSpeech": "adv.",
        "definition": "Extremely."
    },
    {
        "word": "sextet",
        "partOfSpeech": "n.",
        "definition": "A band of six singers or players."
    },
    {
        "word": "sextuple",
        "partOfSpeech": "adj.",
        "definition": "Multiplied by six."
    },
    {
        "word": "sheer",
        "partOfSpeech": "adj.",
        "definition": "Absolute."
    },
    {
        "word": "shiftless",
        "partOfSpeech": "adj.",
        "definition": "Wanting in resource, energy, or executive ability."
    },
    {
        "word": "shrewd",
        "partOfSpeech": "adj.",
        "definition": "Characterized by skill at understanding and profiting by circumstances."
    },
    {
        "word": "shriek",
        "partOfSpeech": "n.",
        "definition": "A sharp, shrill outcry or scream, caused by agony or terror."
    },
    {
        "word": "shrinkage",
        "partOfSpeech": "n.",
        "definition": "A contraction of any material into less bulk or dimension."
    },
    {
        "word": "shrivel",
        "partOfSpeech": "v.",
        "definition": "To draw or be drawn into wrinkles."
    },
    {
        "word": "shuffle",
        "partOfSpeech": "n.",
        "definition": "A mixing or changing the order of things."
    },
    {
        "word": "sibilance",
        "partOfSpeech": "n.",
        "definition": "A hissing sound."
    },
    {
        "word": "sibilant",
        "partOfSpeech": "adj.",
        "definition": "Made with a hissing sound."
    },
    {
        "word": "sibilate",
        "partOfSpeech": "v.",
        "definition": "To give a hissing sound to, as in pronouncing the letter s."
    },
    {
        "word": "sidelong",
        "partOfSpeech": "adj.",
        "definition": "Inclining or tending to one side."
    },
    {
        "word": "sidereal",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to stars or constellations."
    },
    {
        "word": "siege",
        "partOfSpeech": "n.",
        "definition": "A beleaguerment."
    },
    {
        "word": "significance",
        "partOfSpeech": "n.",
        "definition": "Importance."
    },
    {
        "word": "significant",
        "partOfSpeech": "adj.",
        "definition": "Important, especially as pointing something out."
    },
    {
        "word": "signification",
        "partOfSpeech": "n.",
        "definition": "The meaning conveyed by language, actions, or signs."
    },
    {
        "word": "similar",
        "partOfSpeech": "adj.",
        "definition": "Bearing resemblance to one another or to something else."
    },
    {
        "word": "simile",
        "partOfSpeech": "n.",
        "definition": "A comparison which directs the mind to the representative object itself."
    },
    {
        "word": "similitude",
        "partOfSpeech": "n.",
        "definition": "Similarity."
    },
    {
        "word": "simplify",
        "partOfSpeech": "v.",
        "definition": "To make less complex or difficult."
    },
    {
        "word": "simulate",
        "partOfSpeech": "v.",
        "definition": "Imitate."
    },
    {
        "word": "simultaneous",
        "partOfSpeech": "adj.",
        "definition": "Occurring, done, or existing at the same time."
    },
    {
        "word": "sinecure",
        "partOfSpeech": "n.",
        "definition": "Any position having emoluments with few or no duties."
    },
    {
        "word": "singe",
        "partOfSpeech": "v.",
        "definition": "To burn slightly or superficially."
    },
    {
        "word": "sinister",
        "partOfSpeech": "adj.",
        "definition": "Evil."
    },
    {
        "word": "sinuosity",
        "partOfSpeech": "n.",
        "definition": "The quality of curving in and out."
    },
    {
        "word": "sinuous",
        "partOfSpeech": "adj.",
        "definition": "Curving in and out."
    },
    {
        "word": "sinus",
        "partOfSpeech": "n.",
        "definition": "An opening or cavity."
    },
    {
        "word": "siren",
        "partOfSpeech": "n.",
        "definition": "A sea-nymph, described by Homer as dwelling between the island of Circe and Scylla."
    },
    {
        "word": "sirocco",
        "partOfSpeech": "n.",
        "definition": "hot winds from Africa."
    },
    {
        "word": "sisterhood",
        "partOfSpeech": "n.",
        "definition": "A body of sisters united by some bond of sympathy or by a religious vow."
    },
    {
        "word": "skeptic",
        "partOfSpeech": "n.",
        "definition": "One who doubts any statements."
    },
    {
        "word": "skepticism",
        "partOfSpeech": "n.",
        "definition": "The entertainment of doubt concerning something."
    },
    {
        "word": "skiff",
        "partOfSpeech": "n.",
        "definition": "Usually, a small light boat propelled by oars."
    },
    {
        "word": "skirmish",
        "partOfSpeech": "n.",
        "definition": "Desultory fighting between advanced detachments of two armies."
    },
    {
        "word": "sleight",
        "partOfSpeech": "n.",
        "definition": "A trick or feat so deftly done that the manner of performance escapes observation."
    },
    {
        "word": "slight",
        "partOfSpeech": "adj.",
        "definition": "Of a small importance or significance."
    },
    {
        "word": "slothful",
        "partOfSpeech": "adj.",
        "definition": "Lazy."
    },
    {
        "word": "sluggard",
        "partOfSpeech": "n.",
        "definition": "A person habitually lazy or idle."
    },
    {
        "word": "sociable",
        "partOfSpeech": "adj.",
        "definition": "Inclined to seek company."
    },
    {
        "word": "socialism",
        "partOfSpeech": "n.",
        "definition": "A theory of civil polity that aims to secure the reconstruction of society."
    },
    {
        "word": "socialist",
        "partOfSpeech": "adj.",
        "definition": "One who advocates reconstruction of society by collective ownership of land and capital."
    },
    {
        "word": "sociology",
        "partOfSpeech": "n.",
        "definition": "The philosophical study of society."
    },
    {
        "word": "Sol",
        "partOfSpeech": "n.",
        "definition": "The sun."
    },
    {
        "word": "solace",
        "partOfSpeech": "n.",
        "definition": "Comfort in grief, trouble, or calamity."
    },
    {
        "word": "solar",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the sun."
    },
    {
        "word": "solder",
        "partOfSpeech": "n.",
        "definition": "A fusible alloy used for joining metallic surfaces or margins."
    },
    {
        "word": "soldier",
        "partOfSpeech": "n.",
        "definition": "A person engaged in military service."
    },
    {
        "word": "solecism",
        "partOfSpeech": "n.",
        "definition": "Any violation of established rules or customs."
    },
    {
        "word": "solicitor",
        "partOfSpeech": "n.",
        "definition": "One who represents a client in court of justice; an attorney."
    },
    {
        "word": "solicitude",
        "partOfSpeech": "n.",
        "definition": "Uneasiness of mind occasioned by desire, anxiety, or fear."
    },
    {
        "word": "soliloquy",
        "partOfSpeech": "n.",
        "definition": "A monologue."
    },
    {
        "word": "solstice",
        "partOfSpeech": "n.",
        "definition": "The time of year when the sun is at its greatest declination."
    },
    {
        "word": "soluble",
        "partOfSpeech": "adj.",
        "definition": "Capable of being dissolved, as in a fluid."
    },
    {
        "word": "solvent",
        "partOfSpeech": "adj.",
        "definition": "Having sufficient funds to pay all debts."
    },
    {
        "word": "somber",
        "partOfSpeech": "adj.",
        "definition": "Gloomy."
    },
    {
        "word": "somniferous",
        "partOfSpeech": "adj.",
        "definition": "Tending to produce sleep."
    },
    {
        "word": "somnolence",
        "partOfSpeech": "n.",
        "definition": "Oppressive drowsiness."
    },
    {
        "word": "somnolent",
        "partOfSpeech": "adj.",
        "definition": "Sleepy."
    },
    {
        "word": "sonata",
        "partOfSpeech": "n.",
        "definition": "An instrumental composition."
    },
    {
        "word": "sonnet",
        "partOfSpeech": "n.",
        "definition": "A poem of fourteen decasyllabic or octosyllabiclines expressing two successive phrases."
    },
    {
        "word": "sonorous",
        "partOfSpeech": "adj.",
        "definition": "Resonant."
    },
    {
        "word": "soothsayer",
        "partOfSpeech": "n.",
        "definition": "One who claims to have supernatural insight or foresight."
    },
    {
        "word": "sophism",
        "partOfSpeech": "n.",
        "definition": "A false argument understood to be such by the reasoner himself and intentionally used to deceive"
    },
    {
        "word": "sophistical",
        "partOfSpeech": "adj.",
        "definition": "Fallacious."
    },
    {
        "word": "sophisticate",
        "partOfSpeech": "v.",
        "definition": "To deprive of simplicity of mind or manner."
    },
    {
        "word": "sophistry",
        "partOfSpeech": "n.",
        "definition": "Reasoning sound in appearance only, especially when designedly deceptive."
    },
    {
        "word": "soprano",
        "partOfSpeech": "n.",
        "definition": "A woman's or boy's voice of high range."
    },
    {
        "word": "sorcery",
        "partOfSpeech": "n.",
        "definition": "Witchcraft."
    },
    {
        "word": "sordid",
        "partOfSpeech": "adj.",
        "definition": "Of degraded character or nature."
    },
    {
        "word": "souvenir",
        "partOfSpeech": "n.",
        "definition": "A token of remembrance."
    },
    {
        "word": "sparse",
        "partOfSpeech": "adj.",
        "definition": "Thinly diffused."
    },
    {
        "word": "Spartan",
        "partOfSpeech": "adj.",
        "definition": "Exceptionally brave; rigorously severe."
    },
    {
        "word": "spasmodic",
        "partOfSpeech": "adj.",
        "definition": "Convulsive."
    },
    {
        "word": "specialize",
        "partOfSpeech": "v.",
        "definition": "To assume an individual or specific character, or adopt a singular or special course."
    },
    {
        "word": "specialty",
        "partOfSpeech": "n.",
        "definition": "An employment limited to one particular line of work."
    },
    {
        "word": "specie",
        "partOfSpeech": "n.",
        "definition": "A coin or coins of gold, silver, copper, or other metal."
    },
    {
        "word": "species",
        "partOfSpeech": "n.",
        "definition": "A classificatory group of animals or plants subordinate to a genus."
    },
    {
        "word": "specimen",
        "partOfSpeech": "n.",
        "definition": "One of a class of persons or things regarded as representative of the class."
    },
    {
        "word": "specious",
        "partOfSpeech": "adj.",
        "definition": "Plausible."
    },
    {
        "word": "spectator",
        "partOfSpeech": "n.",
        "definition": "One who beholds or looks on."
    },
    {
        "word": "specter",
        "partOfSpeech": "n.",
        "definition": "Apparition."
    },
    {
        "word": "spectrum",
        "partOfSpeech": "n.",
        "definition": "An image formed by rays of light or other radiant energy."
    },
    {
        "word": "speculate",
        "partOfSpeech": "v.",
        "definition": "To pursue inquiries and form conjectures."
    },
    {
        "word": "speculator",
        "partOfSpeech": "n.",
        "definition": "One who makes an investment that involves a risk of loss, but also a chance of profit."
    },
    {
        "word": "sphericity",
        "partOfSpeech": "n.",
        "definition": "The state or condition of being a sphere."
    },
    {
        "word": "spheroid",
        "partOfSpeech": "n.",
        "definition": "A body having nearly the form of a sphere."
    },
    {
        "word": "spherometer",
        "partOfSpeech": "n.",
        "definition": "An instrument for measuring curvature or radii of spherical surfaces."
    },
    {
        "word": "spinous",
        "partOfSpeech": "adj.",
        "definition": "Having spines."
    },
    {
        "word": "spinster",
        "partOfSpeech": "n.",
        "definition": "A woman who has never been married."
    },
    {
        "word": "spontaneous",
        "partOfSpeech": "adj.",
        "definition": "Arising from inherent qualities or tendencies without external efficient cause."
    },
    {
        "word": "sprightly",
        "partOfSpeech": "adj.",
        "definition": "Vivacious."
    },
    {
        "word": "spurious",
        "partOfSpeech": "adj.",
        "definition": "Not genuine."
    },
    {
        "word": "squabble",
        "partOfSpeech": "v.",
        "definition": "To quarrel."
    },
    {
        "word": "squalid",
        "partOfSpeech": "adj.",
        "definition": "Having a dirty, mean, poverty-stricken appearance."
    },
    {
        "word": "squatter",
        "partOfSpeech": "n.",
        "definition": "One who settles on land without permission or right."
    },
    {
        "word": "stagnant",
        "partOfSpeech": "adj.",
        "definition": "Not flowing: said of water, as in a pool."
    },
    {
        "word": "stagnate",
        "partOfSpeech": "v.",
        "definition": "To become dull or inert."
    },
    {
        "word": "stagnation",
        "partOfSpeech": "n.",
        "definition": "The condition of not flowing or not changing."
    },
    {
        "word": "stagy",
        "partOfSpeech": "adj.",
        "definition": "Having a theatrical manner."
    },
    {
        "word": "staid",
        "partOfSpeech": "adj.",
        "definition": "Of a steady and sober character."
    },
    {
        "word": "stallion",
        "partOfSpeech": "n.",
        "definition": "An uncastrated male horse, commonly one kept for breeding."
    },
    {
        "word": "stanchion",
        "partOfSpeech": "n.",
        "definition": "A vertical bar, or a pair of bars, used to confine cattle in a stall."
    },
    {
        "word": "stanza",
        "partOfSpeech": "n.",
        "definition": "A group of rimed lines, usually forming one of a series of similar divisions in a poem."
    },
    {
        "word": "statecraft",
        "partOfSpeech": "n.",
        "definition": "The art of conducting state affairs."
    },
    {
        "word": "static",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to or designating bodies at rest or forces in equilibrium."
    },
    {
        "word": "statics",
        "partOfSpeech": "n.",
        "definition": "The branch of mechanics that treats of the relations that subsist among forces in order."
    },
    {
        "word": "stationary",
        "partOfSpeech": "adj.",
        "definition": "Not moving."
    },
    {
        "word": "statistician",
        "partOfSpeech": "n.",
        "definition": "One who is skilled in collecting and tabulating numerical facts."
    },
    {
        "word": "statuesque",
        "partOfSpeech": "adj.",
        "definition": "Having the grace, pose, or quietude of a statue."
    },
    {
        "word": "statuette",
        "partOfSpeech": "n.",
        "definition": "A figurine."
    },
    {
        "word": "stature",
        "partOfSpeech": "n.",
        "definition": "The natural height of an animal body."
    },
    {
        "word": "statute",
        "partOfSpeech": "n.",
        "definition": "Any authoritatively declared rule, ordinance, decree, or law."
    },
    {
        "word": "stealth",
        "partOfSpeech": "n.",
        "definition": "A concealed manner of acting."
    },
    {
        "word": "stellar",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the stars."
    },
    {
        "word": "steppe",
        "partOfSpeech": "n.",
        "definition": "One of the extensive plains in Russia and Siberia."
    },
    {
        "word": "sterling",
        "partOfSpeech": "adj.",
        "definition": "Genuine."
    },
    {
        "word": "stifle",
        "partOfSpeech": "v.",
        "definition": "To smother."
    },
    {
        "word": "stigma",
        "partOfSpeech": "n.",
        "definition": "A mark of infamy or token of disgrace attaching to a person as the result of evil-doing."
    },
    {
        "word": "stiletto",
        "partOfSpeech": "n.",
        "definition": "A small dagger."
    },
    {
        "word": "stimulant",
        "partOfSpeech": "n.",
        "definition": "Anything that rouses to activity or to quickened action."
    },
    {
        "word": "stimulate",
        "partOfSpeech": "v.",
        "definition": "To rouse to activity or to quickened action."
    },
    {
        "word": "stimulus",
        "partOfSpeech": "n.",
        "definition": "Incentive."
    },
    {
        "word": "stingy",
        "partOfSpeech": "adj.",
        "definition": "Cheap, unwilling to spend money."
    },
    {
        "word": "stipend",
        "partOfSpeech": "n.",
        "definition": "A definite amount paid at stated periods in compensation for services or as an allowance."
    },
    {
        "word": "Stoicism",
        "partOfSpeech": "n.",
        "definition": "The principles or the practice of the Stoics-being very even tempered in success and failure."
    },
    {
        "word": "stolid",
        "partOfSpeech": "adj.",
        "definition": "Expressing no power of feeling or perceiving."
    },
    {
        "word": "strait",
        "partOfSpeech": "n.",
        "definition": "A narrow passage of water connecting two larger bodies of water."
    },
    {
        "word": "stratagem",
        "partOfSpeech": "n.",
        "definition": "Any clever trick or device for obtaining an advantage."
    },
    {
        "word": "stratum",
        "partOfSpeech": "n.",
        "definition": "A natural or artificial layer, bed, or thickness of any substance or material."
    },
    {
        "word": "streamlet",
        "partOfSpeech": "n.",
        "definition": "Rivulet."
    },
    {
        "word": "stringency",
        "partOfSpeech": "n.",
        "definition": "Strictness."
    },
    {
        "word": "stringent",
        "partOfSpeech": "adj.",
        "definition": "Rigid."
    },
    {
        "word": "stripling",
        "partOfSpeech": "n.",
        "definition": "A mere youth."
    },
    {
        "word": "studious",
        "partOfSpeech": "adj.",
        "definition": "Having or showing devotion to the acquisition of knowledge."
    },
    {
        "word": "stultify",
        "partOfSpeech": "v.",
        "definition": "To give an appearance of foolishness to."
    },
    {
        "word": "stupendous",
        "partOfSpeech": "adj.",
        "definition": "Of prodigious size, bulk, or degree."
    },
    {
        "word": "stupor",
        "partOfSpeech": "n.",
        "definition": "Profound lethargy."
    },
    {
        "word": "suasion",
        "partOfSpeech": "n.",
        "definition": "The act of persuading."
    },
    {
        "word": "suave",
        "partOfSpeech": "adj.",
        "definition": "Smooth and pleasant in manner."
    },
    {
        "word": "subacid",
        "partOfSpeech": "adj.",
        "definition": "Somewhat sharp or biting."
    },
    {
        "word": "subaquatic",
        "partOfSpeech": "adj.",
        "definition": "Being, formed, or operating under water."
    },
    {
        "word": "subconscious",
        "partOfSpeech": "adj.",
        "definition": "Being or occurring in the mind, but without attendant consciousness or conscious perception."
    },
    {
        "word": "subjacent",
        "partOfSpeech": "adj.",
        "definition": "Situated directly underneath."
    },
    {
        "word": "subjection",
        "partOfSpeech": "n.",
        "definition": "The act of bringing into a state of submission."
    },
    {
        "word": "subjugate",
        "partOfSpeech": "v.",
        "definition": "To conquer."
    },
    {
        "word": "subliminal",
        "partOfSpeech": "adj.",
        "definition": "Being beneath the threshold of consciousness."
    },
    {
        "word": "sublingual",
        "partOfSpeech": "adj.",
        "definition": "Situated beneath the tongue."
    },
    {
        "word": "submarine",
        "partOfSpeech": "adj.",
        "definition": "Existing, done, or operating beneath the surface of the sea."
    },
    {
        "word": "submerge",
        "partOfSpeech": "v.",
        "definition": "To place or plunge under water."
    },
    {
        "word": "submergence",
        "partOfSpeech": "n.",
        "definition": "The act of submerging."
    },
    {
        "word": "submersible",
        "partOfSpeech": "adj.",
        "definition": "Capable of being put underwater."
    },
    {
        "word": "submersion",
        "partOfSpeech": "n.",
        "definition": "The act of submerging."
    },
    {
        "word": "submission",
        "partOfSpeech": "n.",
        "definition": "A yielding to the power or authority of another."
    },
    {
        "word": "submittal",
        "partOfSpeech": "n.",
        "definition": "The act of submitting."
    },
    {
        "word": "subordinate",
        "partOfSpeech": "adj.",
        "definition": "Belonging to an inferior order in a classification."
    },
    {
        "word": "subsequent",
        "partOfSpeech": "adj.",
        "definition": "Following in time."
    },
    {
        "word": "subservience",
        "partOfSpeech": "n.",
        "definition": "The quality, character, or condition of being servilely following another's behests."
    },
    {
        "word": "subservient",
        "partOfSpeech": "adj.",
        "definition": "Servilely following another's behests."
    },
    {
        "word": "subside",
        "partOfSpeech": "v.",
        "definition": "To relapse into a state of repose and tranquility."
    },
    {
        "word": "subsist",
        "partOfSpeech": "v.",
        "definition": "To be maintained or sustained."
    },
    {
        "word": "subsistence",
        "partOfSpeech": "n.",
        "definition": "Sustenance."
    },
    {
        "word": "substantive",
        "partOfSpeech": "adj.",
        "definition": "Solid."
    },
    {
        "word": "subtend",
        "partOfSpeech": "v.",
        "definition": "To extend opposite to."
    },
    {
        "word": "subterfuge",
        "partOfSpeech": "n.",
        "definition": "Evasion."
    },
    {
        "word": "subterranean",
        "partOfSpeech": "adj.",
        "definition": "Situated or occurring below the surface of the earth."
    },
    {
        "word": "subtle",
        "partOfSpeech": "adj.",
        "definition": "Discriminating."
    },
    {
        "word": "subtrahend",
        "partOfSpeech": "n.",
        "definition": "That which is to be subtracted."
    },
    {
        "word": "subversion",
        "partOfSpeech": "n.",
        "definition": "An overthrow, as from the foundation."
    },
    {
        "word": "subvert",
        "partOfSpeech": "v.",
        "definition": "To bring to ruin."
    },
    {
        "word": "succeed",
        "partOfSpeech": "v.",
        "definition": "To accomplish what is attempted or intended."
    },
    {
        "word": "success",
        "partOfSpeech": "n.",
        "definition": "A favorable or prosperous course or termination of anything attempted."
    },
    {
        "word": "successful",
        "partOfSpeech": "adj.",
        "definition": "Having reached a high degree of worldly prosperity."
    },
    {
        "word": "successor",
        "partOfSpeech": "n.",
        "definition": "One who or that which takes the place of a predecessor or preceding thing."
    },
    {
        "word": "succinct",
        "partOfSpeech": "adj.",
        "definition": "Concise."
    },
    {
        "word": "succulent",
        "partOfSpeech": "adj.",
        "definition": "Juicy."
    },
    {
        "word": "succumb",
        "partOfSpeech": "v.",
        "definition": "To cease to resist."
    },
    {
        "word": "sufferance",
        "partOfSpeech": "n.",
        "definition": "Toleration."
    },
    {
        "word": "sufficiency",
        "partOfSpeech": "n.",
        "definition": "An ample or adequate supply."
    },
    {
        "word": "suffrage",
        "partOfSpeech": "n.",
        "definition": "The right or privilege of voting."
    },
    {
        "word": "suffuse",
        "partOfSpeech": "v.",
        "definition": "To cover or fill the surface of."
    },
    {
        "word": "suggestible",
        "partOfSpeech": "adj.",
        "definition": "That can be suggested."
    },
    {
        "word": "suggestive",
        "partOfSpeech": "adj.",
        "definition": "Stimulating to thought or reflection."
    },
    {
        "word": "summary",
        "partOfSpeech": "n.",
        "definition": "An abstract."
    },
    {
        "word": "sumptuous",
        "partOfSpeech": "adj.",
        "definition": "Rich and costly."
    },
    {
        "word": "superabundance",
        "partOfSpeech": "n.",
        "definition": "An excessive amount."
    },
    {
        "word": "superadd",
        "partOfSpeech": "v.",
        "definition": "To add in addition to what has been added."
    },
    {
        "word": "superannuate",
        "partOfSpeech": "v.",
        "definition": "To become deteriorated or incapacitated by long service."
    },
    {
        "word": "superb",
        "partOfSpeech": "adj.",
        "definition": "Sumptuously elegant."
    },
    {
        "word": "supercilious",
        "partOfSpeech": "adj.",
        "definition": "Exhibiting haughty and careless contempt."
    },
    {
        "word": "superficial",
        "partOfSpeech": "adj.",
        "definition": "Knowing and understanding only the ordinary and the obvious."
    },
    {
        "word": "superfluity",
        "partOfSpeech": "n.",
        "definition": "That part of anything that is in excess of what is needed."
    },
    {
        "word": "superfluous",
        "partOfSpeech": "adj.",
        "definition": "Being more than is needed."
    },
    {
        "word": "superheat",
        "partOfSpeech": "v.",
        "definition": "To heat to excess."
    },
    {
        "word": "superintend",
        "partOfSpeech": "v.",
        "definition": "To have the charge and direction of, especially of some work or movement."
    },
    {
        "word": "superintendence",
        "partOfSpeech": "n.",
        "definition": "Direction and management."
    },
    {
        "word": "superintendent",
        "partOfSpeech": "n.",
        "definition": "One who has the charge and direction of, especially of some work or movement."
    },
    {
        "word": "superlative",
        "partOfSpeech": "n.",
        "definition": "That which is of the highest possible excellence or eminence."
    },
    {
        "word": "supernatural",
        "partOfSpeech": "adj.",
        "definition": "Caused miraculously or by the immediate exercise of divine power."
    },
    {
        "word": "supernumerary",
        "partOfSpeech": "adj.",
        "definition": "Superfluous."
    },
    {
        "word": "supersede",
        "partOfSpeech": "v.",
        "definition": "To displace."
    },
    {
        "word": "supine",
        "partOfSpeech": "adj.",
        "definition": "Lying on the back."
    },
    {
        "word": "supplant",
        "partOfSpeech": "v.",
        "definition": "To take the place of."
    },
    {
        "word": "supple",
        "partOfSpeech": "adj.",
        "definition": "Easily bent."
    },
    {
        "word": "supplementary",
        "partOfSpeech": "adj.",
        "definition": "Being an addition to."
    },
    {
        "word": "supplicant",
        "partOfSpeech": "n.",
        "definition": "One who asks humbly and earnestly."
    },
    {
        "word": "supplicate",
        "partOfSpeech": "v.",
        "definition": "To beg."
    },
    {
        "word": "supposition",
        "partOfSpeech": "n.",
        "definition": "Conjecture."
    },
    {
        "word": "suppress",
        "partOfSpeech": "v.",
        "definition": "To prevent from being disclosed or punished."
    },
    {
        "word": "suppressible",
        "partOfSpeech": "adj.",
        "definition": "Capable of being suppressed."
    },
    {
        "word": "suppression",
        "partOfSpeech": "n.",
        "definition": "A forcible putting or keeping down."
    },
    {
        "word": "supramundane",
        "partOfSpeech": "adj.",
        "definition": "Supernatural."
    },
    {
        "word": "surcharge",
        "partOfSpeech": "n.",
        "definition": "An additional amount charged."
    },
    {
        "word": "surety",
        "partOfSpeech": "n.",
        "definition": "Security for payment or performance."
    },
    {
        "word": "surfeit",
        "partOfSpeech": "v.",
        "definition": "To feed to fullness or to satiety."
    },
    {
        "word": "surmise",
        "partOfSpeech": "v.",
        "definition": "To conjecture."
    },
    {
        "word": "surmount",
        "partOfSpeech": "v.",
        "definition": "To overcome by force of will."
    },
    {
        "word": "surreptitious",
        "partOfSpeech": "adj.",
        "definition": "Clandestine."
    },
    {
        "word": "surrogate",
        "partOfSpeech": "n.",
        "definition": "One who or that which is substituted for or appointed to act in place of another."
    },
    {
        "word": "surround",
        "partOfSpeech": "v.",
        "definition": "To encircle."
    },
    {
        "word": "surveyor",
        "partOfSpeech": "n.",
        "definition": "A land-measurer."
    },
    {
        "word": "susceptibility",
        "partOfSpeech": "n.",
        "definition": "A specific capability of feeling or emotion."
    },
    {
        "word": "susceptible",
        "partOfSpeech": "adj.",
        "definition": "Easily under a specified power or influence."
    },
    {
        "word": "suspense",
        "partOfSpeech": "n.",
        "definition": "Uncertainty."
    },
    {
        "word": "suspension",
        "partOfSpeech": "n.",
        "definition": "A hanging from a support."
    },
    {
        "word": "suspicious",
        "partOfSpeech": "adj.",
        "definition": "Inclined to doubt or mistrust."
    },
    {
        "word": "sustenance",
        "partOfSpeech": "n.",
        "definition": "Food."
    },
    {
        "word": "swarthy",
        "partOfSpeech": "adj.",
        "definition": "Having a dark hue, especially a dark or sunburned complexion."
    },
    {
        "word": "Sybarite",
        "partOfSpeech": "n.",
        "definition": "A luxurious person."
    },
    {
        "word": "sycophant",
        "partOfSpeech": "n.",
        "definition": "A servile flatterer, especially of those in authority or influence."
    },
    {
        "word": "syllabic",
        "partOfSpeech": "adj.",
        "definition": "Consisting of that which is uttered in a single vocal impulse."
    },
    {
        "word": "syllabication",
        "partOfSpeech": "n.",
        "definition": "Division of words into that which is uttered in a single vocal impulse."
    },
    {
        "word": "syllable",
        "partOfSpeech": "n.",
        "definition": "That which is uttered in a single vocal impulse."
    },
    {
        "word": "syllabus",
        "partOfSpeech": "n.",
        "definition": "Outline of a subject, course, lecture, or treatise."
    },
    {
        "word": "sylph",
        "partOfSpeech": "n.",
        "definition": "A slender, graceful young woman or girl."
    },
    {
        "word": "symmetrical",
        "partOfSpeech": "adj.",
        "definition": "Well-balanced."
    },
    {
        "word": "symmetry",
        "partOfSpeech": "n.",
        "definition": "Relative proportion and harmony."
    },
    {
        "word": "sympathetic",
        "partOfSpeech": "adj.",
        "definition": "Having a fellow-feeling for or like feelings with another or others."
    },
    {
        "word": "sympathize",
        "partOfSpeech": "v.",
        "definition": "To share the sentiments or mental states of another."
    },
    {
        "word": "symphonic",
        "partOfSpeech": "adj.",
        "definition": "Characterized by a harmonious or agreeable mingling of sounds."
    },
    {
        "word": "symphonious",
        "partOfSpeech": "adj.",
        "definition": "Marked by a harmonious or agreeable mingling of sounds."
    },
    {
        "word": "symphony",
        "partOfSpeech": "n.",
        "definition": "A harmonious or agreeable mingling of sounds."
    },
    {
        "word": "synchronism",
        "partOfSpeech": "n.",
        "definition": "Simultaneousness."
    },
    {
        "word": "syndicate",
        "partOfSpeech": "n.",
        "definition": "An association of individuals united for the prosecution of some enterprise."
    },
    {
        "word": "syneresis",
        "partOfSpeech": "n.",
        "definition": "The coalescence of two vowels or syllables, as e'er for ever."
    },
    {
        "word": "synod",
        "partOfSpeech": "n.",
        "definition": "An ecclesiastical council."
    },
    {
        "word": "synonym",
        "partOfSpeech": "n.",
        "definition": "A word having the same or almost the same meaning as some other."
    },
    {
        "word": "synopsis",
        "partOfSpeech": "n.",
        "definition": "A syllabus or summary."
    },
    {
        "word": "systematic",
        "partOfSpeech": "adj.",
        "definition": "Methodical."
    },
    {
        "word": "tableau",
        "partOfSpeech": "n.",
        "definition": "An arrangement of inanimate figures representing a scene from real life."
    },
    {
        "word": "tacit",
        "partOfSpeech": "adj.",
        "definition": "Understood."
    },
    {
        "word": "taciturn",
        "partOfSpeech": "adj.",
        "definition": "Disinclined to conversation."
    },
    {
        "word": "tack",
        "partOfSpeech": "n.",
        "definition": "A small sharp-pointed nail."
    },
    {
        "word": "tact",
        "partOfSpeech": "n.",
        "definition": "Fine or ready mental discernment shown in saying or doing the proper thing."
    },
    {
        "word": "tactician",
        "partOfSpeech": "n.",
        "definition": "One who directs affairs with skill and shrewdness."
    },
    {
        "word": "tactics",
        "partOfSpeech": "n.",
        "definition": "Any maneuvering or adroit management for effecting an object."
    },
    {
        "word": "tangency",
        "partOfSpeech": "n.",
        "definition": "The state of touching."
    },
    {
        "word": "tangent",
        "partOfSpeech": "adj.",
        "definition": "Touching."
    },
    {
        "word": "tangible",
        "partOfSpeech": "adj.",
        "definition": "Perceptible by touch."
    },
    {
        "word": "tannery",
        "partOfSpeech": "n.",
        "definition": "A place where leather is tanned."
    },
    {
        "word": "tantalize",
        "partOfSpeech": "v.",
        "definition": "To tease."
    },
    {
        "word": "tantamount",
        "partOfSpeech": "adj.",
        "definition": "Having equal or equivalent value, effect, or import."
    },
    {
        "word": "tapestry",
        "partOfSpeech": "n.",
        "definition": "A fabric to which a pattern is applied with a needle, designed for ornamental hangings."
    },
    {
        "word": "tarnish",
        "partOfSpeech": "v.",
        "definition": "To lessen or destroy the luster of in any way."
    },
    {
        "word": "taut",
        "partOfSpeech": "adj.",
        "definition": "Stretched tight."
    },
    {
        "word": "taxation",
        "partOfSpeech": "n.",
        "definition": "A levy, by government, of a fixed contribution."
    },
    {
        "word": "taxidermy",
        "partOfSpeech": "n.",
        "definition": "The art or process of preserving dead animals or parts of them."
    },
    {
        "word": "technic",
        "partOfSpeech": "adj.",
        "definition": "Technical."
    },
    {
        "word": "technicality",
        "partOfSpeech": "n.",
        "definition": "Something peculiar to a particular art, trade, or the like."
    },
    {
        "word": "technique",
        "partOfSpeech": "n.",
        "definition": "Manner of performance."
    },
    {
        "word": "technography",
        "partOfSpeech": "n.",
        "definition": "The scientific description or study of human arts and industries in their historic development."
    },
    {
        "word": "technology",
        "partOfSpeech": "n.",
        "definition": "The knowledge relating to industries and manufactures."
    },
    {
        "word": "teem",
        "partOfSpeech": "v.",
        "definition": "To be full to overflowing."
    },
    {
        "word": "telepathy",
        "partOfSpeech": "n.",
        "definition": "Thought-transference."
    },
    {
        "word": "telephony",
        "partOfSpeech": "n.",
        "definition": "The art or process of communicating by telephone."
    },
    {
        "word": "telescope",
        "partOfSpeech": "v.",
        "definition": "To drive together so that one slides into the another like the sections of a spy-glass."
    },
    {
        "word": "telltale",
        "partOfSpeech": "adj.",
        "definition": "That gives warning or information."
    },
    {
        "word": "temerity",
        "partOfSpeech": "n.",
        "definition": "Recklessness."
    },
    {
        "word": "temporal",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to or concerned with the affairs of the present life."
    },
    {
        "word": "temporary",
        "partOfSpeech": "adj.",
        "definition": "Lasting for a short time only."
    },
    {
        "word": "temporize",
        "partOfSpeech": "v.",
        "definition": "To pursue a policy of delay."
    },
    {
        "word": "tempt",
        "partOfSpeech": "v.",
        "definition": "To offer to (somebody) an inducement to do wrong."
    },
    {
        "word": "tempter",
        "partOfSpeech": "n.",
        "definition": "An allurer or enticer to evil."
    },
    {
        "word": "tenacious",
        "partOfSpeech": "adj.",
        "definition": "Unyielding."
    },
    {
        "word": "tenant",
        "partOfSpeech": "n.",
        "definition": "An occupant."
    },
    {
        "word": "tendency",
        "partOfSpeech": "n.",
        "definition": "Direction or inclination, as toward some objector end."
    },
    {
        "word": "tenet",
        "partOfSpeech": "n.",
        "definition": "Any opinion, principle, dogma, or doctrine that a person believes or maintains as true."
    },
    {
        "word": "tenor",
        "partOfSpeech": "n.",
        "definition": "A settled course or manner of progress."
    },
    {
        "word": "tense",
        "partOfSpeech": "adj.",
        "definition": "Strained to stiffness."
    },
    {
        "word": "tentative",
        "partOfSpeech": "adj.",
        "definition": "Done as an experiment."
    },
    {
        "word": "tenure",
        "partOfSpeech": "n.",
        "definition": "The term during which a thing is held."
    },
    {
        "word": "tercentenary",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to a period of 300 years."
    },
    {
        "word": "termagant",
        "partOfSpeech": "adj.",
        "definition": "Violently abusive and quarrelsome."
    },
    {
        "word": "terminal",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to or creative of a boundary, limit."
    },
    {
        "word": "terminate",
        "partOfSpeech": "v.",
        "definition": "To put an end or stop to."
    },
    {
        "word": "termination",
        "partOfSpeech": "n.",
        "definition": "The act of ending or concluding."
    },
    {
        "word": "terminus",
        "partOfSpeech": "n.",
        "definition": "The final point or goal."
    },
    {
        "word": "terrify",
        "partOfSpeech": "v.",
        "definition": "To fill with extreme fear."
    },
    {
        "word": "territorial",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the domain over which a sovereign state exercises jurisdiction."
    },
    {
        "word": "terse",
        "partOfSpeech": "adj.",
        "definition": "Pithy."
    },
    {
        "word": "testament",
        "partOfSpeech": "n.",
        "definition": "A will."
    },
    {
        "word": "testator",
        "partOfSpeech": "n.",
        "definition": "The maker of a will."
    },
    {
        "word": "testimonial",
        "partOfSpeech": "n.",
        "definition": "A formal token of regard, often presented in public."
    },
    {
        "word": "thearchy",
        "partOfSpeech": "n.",
        "definition": "Government by a supreme deity."
    },
    {
        "word": "theism",
        "partOfSpeech": "n.",
        "definition": "Belief in God."
    },
    {
        "word": "theocracy",
        "partOfSpeech": "n.",
        "definition": "A government administered by ecclesiastics."
    },
    {
        "word": "theocrasy",
        "partOfSpeech": "n.",
        "definition": "The mixed worship of polytheism."
    },
    {
        "word": "theologian",
        "partOfSpeech": "n.",
        "definition": "A professor of divinity."
    },
    {
        "word": "theological",
        "partOfSpeech": "adj.",
        "definition": "Based on or growing out of divine revelation."
    },
    {
        "word": "theology",
        "partOfSpeech": "n.",
        "definition": "The branch of theological science that treats of God."
    },
    {
        "word": "theoretical",
        "partOfSpeech": "adj.",
        "definition": "Directed toward knowledge for its own sake without respect to applications."
    },
    {
        "word": "theorist",
        "partOfSpeech": "n.",
        "definition": "One given to speculating."
    },
    {
        "word": "theorize",
        "partOfSpeech": "v.",
        "definition": "To speculate."
    },
    {
        "word": "thereabout",
        "partOfSpeech": "adv.",
        "definition": "Near that number, quantity, degree, place, or time, approximately."
    },
    {
        "word": "therefor",
        "partOfSpeech": "adv.",
        "definition": "For that or this."
    },
    {
        "word": "thermal",
        "partOfSpeech": "adj.",
        "definition": "Of or pertaining to heat."
    },
    {
        "word": "thermoelectric",
        "partOfSpeech": "adj.",
        "definition": "Denoting electricity produced by heat."
    },
    {
        "word": "thermoelectricity",
        "partOfSpeech": "n.",
        "definition": "Electricity generated by differences of temperature,"
    },
    {
        "word": "thesis",
        "partOfSpeech": "n.",
        "definition": "An essay or treatise on a particular subject."
    },
    {
        "word": "thoroughbred",
        "partOfSpeech": "adj.",
        "definition": "Bred from the best or purest blood or stock."
    },
    {
        "word": "thoroughfare",
        "partOfSpeech": "n.",
        "definition": "A public street or road."
    },
    {
        "word": "thrall",
        "partOfSpeech": "n.",
        "definition": "One controlled by an appetite or a passion."
    },
    {
        "word": "tilth",
        "partOfSpeech": "n.",
        "definition": "Cultivation."
    },
    {
        "word": "timbre",
        "partOfSpeech": "n.",
        "definition": "The quality of a tone, as distinguished from intensity and pitch."
    },
    {
        "word": "timorous",
        "partOfSpeech": "adj.",
        "definition": "Lacking courage."
    },
    {
        "word": "tincture",
        "partOfSpeech": "n.",
        "definition": "A solution, usually alcoholic, of some principle used in medicine."
    },
    {
        "word": "tinge",
        "partOfSpeech": "n.",
        "definition": "A faint trace of color."
    },
    {
        "word": "tipsy",
        "partOfSpeech": "adj.",
        "definition": "Befuddled with drinks."
    },
    {
        "word": "tirade",
        "partOfSpeech": "n.",
        "definition": "Harangue."
    },
    {
        "word": "tireless",
        "partOfSpeech": "adj.",
        "definition": "Untiring."
    },
    {
        "word": "tiresome",
        "partOfSpeech": "adj.",
        "definition": "Wearisome."
    },
    {
        "word": "Titanic",
        "partOfSpeech": "adj.",
        "definition": "Of vast size or strength."
    },
    {
        "word": "toilsome",
        "partOfSpeech": "adj.",
        "definition": "Laborious."
    },
    {
        "word": "tolerable",
        "partOfSpeech": "adj.",
        "definition": "Moderately good."
    },
    {
        "word": "tolerance",
        "partOfSpeech": "n.",
        "definition": "Forbearance in judging of the acts or opinions of others."
    },
    {
        "word": "tolerant",
        "partOfSpeech": "adj.",
        "definition": "Indulgent."
    },
    {
        "word": "tolerate",
        "partOfSpeech": "v.",
        "definition": "To passively permit or put up with."
    },
    {
        "word": "toleration",
        "partOfSpeech": "n.",
        "definition": "A spirit of charitable leniency."
    },
    {
        "word": "topography",
        "partOfSpeech": "n.",
        "definition": "The art of representing on a map the physical features of any locality or region with accuracy."
    },
    {
        "word": "torpor",
        "partOfSpeech": "n.",
        "definition": "Apathy."
    },
    {
        "word": "torrid",
        "partOfSpeech": "adj.",
        "definition": "Excessively hot."
    },
    {
        "word": "tortious",
        "partOfSpeech": "adj.",
        "definition": "Wrongful."
    },
    {
        "word": "tortuous",
        "partOfSpeech": "adj.",
        "definition": "Abounding in irregular bends or turns."
    },
    {
        "word": "torturous",
        "partOfSpeech": "adj.",
        "definition": "Marked by extreme suffering."
    },
    {
        "word": "tractable",
        "partOfSpeech": "adj.",
        "definition": "Easily led or controlled."
    },
    {
        "word": "trait",
        "partOfSpeech": "n.",
        "definition": "A distinguishing feature or quality."
    },
    {
        "word": "trajectory",
        "partOfSpeech": "n.",
        "definition": "The path described by a projectile moving under given forces."
    },
    {
        "word": "trammel",
        "partOfSpeech": "n.",
        "definition": "An impediment."
    },
    {
        "word": "tranquil",
        "partOfSpeech": "adj.",
        "definition": "Calm."
    },
    {
        "word": "tranquilize",
        "partOfSpeech": "v.",
        "definition": "To soothe."
    },
    {
        "word": "tranquility",
        "partOfSpeech": "n.",
        "definition": "Calmness."
    },
    {
        "word": "transalpine",
        "partOfSpeech": "adj.",
        "definition": "Situated on the other side of the Alps."
    },
    {
        "word": "transact",
        "partOfSpeech": "v.",
        "definition": "To do business."
    },
    {
        "word": "transatlantic",
        "partOfSpeech": "adj.",
        "definition": "Situated beyond or on the other side of the Atlantic."
    },
    {
        "word": "transcend",
        "partOfSpeech": "v.",
        "definition": "To surpass."
    },
    {
        "word": "transcendent",
        "partOfSpeech": "adj.",
        "definition": "Surpassing."
    },
    {
        "word": "transcontinental",
        "partOfSpeech": "adj.",
        "definition": "Extending or passing across a continent."
    },
    {
        "word": "transcribe",
        "partOfSpeech": "v.",
        "definition": "To write over again (something already written)"
    },
    {
        "word": "transcript",
        "partOfSpeech": "n.",
        "definition": "A copy made directly from an original."
    },
    {
        "word": "transfer",
        "partOfSpeech": "v.",
        "definition": "To convey, remove, or cause to pass from one person or place to another."
    },
    {
        "word": "transferable",
        "partOfSpeech": "adj.",
        "definition": "Capable of being conveyed from one person or place to another."
    },
    {
        "word": "transferee",
        "partOfSpeech": "n.",
        "definition": "The person to whom a transfer is made."
    },
    {
        "word": "transference",
        "partOfSpeech": "n.",
        "definition": "The act of conveying from one person or place to another."
    },
    {
        "word": "transferrer",
        "partOfSpeech": "n.",
        "definition": "One who or that which conveys from one person or place to another."
    },
    {
        "word": "transfigure",
        "partOfSpeech": "v.",
        "definition": "To give an exalted meaning or glorified appearance to."
    },
    {
        "word": "transfuse",
        "partOfSpeech": "v.",
        "definition": "To pour or cause to pass, as a fluid, from one vessel to another."
    },
    {
        "word": "transfusible",
        "partOfSpeech": "adj.",
        "definition": "Capable of being poured from one vessel to another."
    },
    {
        "word": "transfusion",
        "partOfSpeech": "n.",
        "definition": "The act of pouring from one vessel to another."
    },
    {
        "word": "transgress",
        "partOfSpeech": "v.",
        "definition": "To break a law."
    },
    {
        "word": "transience",
        "partOfSpeech": "n.",
        "definition": "Something that is of short duration."
    },
    {
        "word": "transient",
        "partOfSpeech": "n.",
        "definition": "One who or that which is only of temporary existence."
    },
    {
        "word": "transition",
        "partOfSpeech": "n.",
        "definition": "Passage from one place, condition, or action to another."
    },
    {
        "word": "transitory",
        "partOfSpeech": "adj.",
        "definition": "Existing for a short time only."
    },
    {
        "word": "translate",
        "partOfSpeech": "v.",
        "definition": "To give the sense or equivalent of in another language or dialect."
    },
    {
        "word": "translator",
        "partOfSpeech": "n.",
        "definition": "An interpreter."
    },
    {
        "word": "translucence",
        "partOfSpeech": "n.",
        "definition": "The property or state of allowing the passage of light."
    },
    {
        "word": "translucent",
        "partOfSpeech": "adj.",
        "definition": "Allowing the passage of light."
    },
    {
        "word": "transmissible",
        "partOfSpeech": "adj.",
        "definition": "That may e sent through or across."
    },
    {
        "word": "transmission",
        "partOfSpeech": "n.",
        "definition": "The act of sending through or across."
    },
    {
        "word": "transmit",
        "partOfSpeech": "v.",
        "definition": "To send trough or across."
    },
    {
        "word": "transmute",
        "partOfSpeech": "v.",
        "definition": "To change in nature, substance, or form."
    },
    {
        "word": "transparent",
        "partOfSpeech": "adj.",
        "definition": "Easy to see through or understand."
    },
    {
        "word": "transpire",
        "partOfSpeech": "v.",
        "definition": "To come to pass."
    },
    {
        "word": "transplant",
        "partOfSpeech": "v.",
        "definition": "To remove and plant in another place."
    },
    {
        "word": "transposition",
        "partOfSpeech": "n.",
        "definition": "The act of reversing the order or changing the place of."
    },
    {
        "word": "transverse",
        "partOfSpeech": "adj.",
        "definition": "Lying or being across or in a crosswise direction."
    },
    {
        "word": "travail",
        "partOfSpeech": "n.",
        "definition": "Hard or agonizing labor."
    },
    {
        "word": "travesty",
        "partOfSpeech": "n.",
        "definition": "A grotesque imitation."
    },
    {
        "word": "treacherous",
        "partOfSpeech": "adj.",
        "definition": "Perfidious."
    },
    {
        "word": "treachery",
        "partOfSpeech": "n.",
        "definition": "Violation of allegiance, confidence, or plighted faith."
    },
    {
        "word": "treasonable",
        "partOfSpeech": "adj.",
        "definition": "Of the nature of betrayal, treachery, or breech of allegiance."
    },
    {
        "word": "treatise",
        "partOfSpeech": "n.",
        "definition": "An elaborate literary composition presenting a subject in all its parts."
    },
    {
        "word": "treble",
        "partOfSpeech": "adj.",
        "definition": "Multiplied by three."
    },
    {
        "word": "trebly",
        "partOfSpeech": "adv.",
        "definition": "Triply."
    },
    {
        "word": "tremendous",
        "partOfSpeech": "adj.",
        "definition": "Awe-inspiring."
    },
    {
        "word": "tremor",
        "partOfSpeech": "n.",
        "definition": "An involuntary trembling or shivering."
    },
    {
        "word": "tremulous",
        "partOfSpeech": "adj.",
        "definition": "Characterized by quivering or unsteadiness."
    },
    {
        "word": "trenchant",
        "partOfSpeech": "adj.",
        "definition": "Cutting deeply and quickly."
    },
    {
        "word": "trepidation",
        "partOfSpeech": "n.",
        "definition": "Nervous uncertainty of feeling."
    },
    {
        "word": "trestle",
        "partOfSpeech": "n.",
        "definition": "An open braced framework for supporting the horizontal stringers of a railway-bridge."
    },
    {
        "word": "triad",
        "partOfSpeech": "n.",
        "definition": "A group of three persons of things."
    },
    {
        "word": "tribune",
        "partOfSpeech": "n.",
        "definition": "Any champion of the rights and liberties of the people: often used as the name for a newspaper."
    },
    {
        "word": "trickery",
        "partOfSpeech": "n.",
        "definition": "Artifice."
    },
    {
        "word": "tricolor",
        "partOfSpeech": "adj.",
        "definition": "Of three colors."
    },
    {
        "word": "tricycle",
        "partOfSpeech": "n.",
        "definition": "A three-wheeled vehicle."
    },
    {
        "word": "trident",
        "partOfSpeech": "n.",
        "definition": "The three-pronged fork that was the emblem of Neptune."
    },
    {
        "word": "triennial",
        "partOfSpeech": "adj.",
        "definition": "Taking place every third year."
    },
    {
        "word": "trimness",
        "partOfSpeech": "n.",
        "definition": "Neatness."
    },
    {
        "word": "trinity",
        "partOfSpeech": "n.",
        "definition": "A threefold personality existing in the one divine being or substance."
    },
    {
        "word": "trio",
        "partOfSpeech": "n.",
        "definition": "Three things grouped or associated together."
    },
    {
        "word": "triple",
        "partOfSpeech": "adj.",
        "definition": "Threefold."
    },
    {
        "word": "triplicate",
        "partOfSpeech": "adj.",
        "definition": "Composed of or pertaining to three related things or parts."
    },
    {
        "word": "triplicity",
        "partOfSpeech": "n.",
        "definition": "The state of being triple or threefold."
    },
    {
        "word": "tripod",
        "partOfSpeech": "n.",
        "definition": "A three-legged stand, usually hinged near the top, for supporting some instrument."
    },
    {
        "word": "trisect",
        "partOfSpeech": "v.",
        "definition": "To divide into three parts, especially into three equal parts."
    },
    {
        "word": "trite",
        "partOfSpeech": "adj.",
        "definition": "Made commonplace by frequent repetition."
    },
    {
        "word": "triumvir",
        "partOfSpeech": "n.",
        "definition": "One of three men united coordinately in public office or authority."
    },
    {
        "word": "trivial",
        "partOfSpeech": "adj.",
        "definition": "Of little importance or value."
    },
    {
        "word": "troublesome",
        "partOfSpeech": "adj.",
        "definition": "Burdensome."
    },
    {
        "word": "truculence",
        "partOfSpeech": "n.",
        "definition": "Ferocity."
    },
    {
        "word": "truculent",
        "partOfSpeech": "adj.",
        "definition": "Having the character or the spirit of a savage."
    },
    {
        "word": "truism",
        "partOfSpeech": "n.",
        "definition": "A statement so plainly true as hardly to require statement or proof."
    },
    {
        "word": "truthful",
        "partOfSpeech": "adj.",
        "definition": "Veracious."
    },
    {
        "word": "turgid",
        "partOfSpeech": "adj.",
        "definition": "Swollen."
    },
    {
        "word": "turpitude",
        "partOfSpeech": "n.",
        "definition": "Depravity."
    },
    {
        "word": "tutelage",
        "partOfSpeech": "n.",
        "definition": "The act of training or the state of being under instruction."
    },
    {
        "word": "tutelar",
        "partOfSpeech": "adj.",
        "definition": "Protective."
    },
    {
        "word": "tutorship",
        "partOfSpeech": "n.",
        "definition": "The office of a guardian."
    },
    {
        "word": "twinge",
        "partOfSpeech": "n.",
        "definition": "A darting momentary local pain."
    },
    {
        "word": "typical",
        "partOfSpeech": "adj.",
        "definition": "Characteristic."
    },
    {
        "word": "typify",
        "partOfSpeech": "v.",
        "definition": "To serve as a characteristic example of."
    },
    {
        "word": "typographical",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to typography or printing."
    },
    {
        "word": "typography",
        "partOfSpeech": "n.",
        "definition": "The arrangement of composed type, or the appearance of printed matter."
    },
    {
        "word": "tyrannical",
        "partOfSpeech": "adj.",
        "definition": "Despotic."
    },
    {
        "word": "tyranny",
        "partOfSpeech": "n.",
        "definition": "Absolute power arbitrarily or unjustly administrated."
    },
    {
        "word": "tyro",
        "partOfSpeech": "n.",
        "definition": "One slightly skilled in or acquainted with any trade or profession."
    },
    {
        "word": "ubiquitous",
        "partOfSpeech": "adj.",
        "definition": "Being present everywhere."
    },
    {
        "word": "ulterior",
        "partOfSpeech": "adj.",
        "definition": "Not so pertinent as something else to the matter spoken of."
    },
    {
        "word": "ultimate",
        "partOfSpeech": "adj.",
        "definition": "Beyond which there is nothing else."
    },
    {
        "word": "ultimatum",
        "partOfSpeech": "n.",
        "definition": "A final statement or proposal, as concerning terms or conditions."
    },
    {
        "word": "ultramundane",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to supernatural things or to another life."
    },
    {
        "word": "ultramontane",
        "partOfSpeech": "adj.",
        "definition": "Beyond the mountains, especially beyond the Alps (that is, on their Italian side)."
    },
    {
        "word": "umbrage",
        "partOfSpeech": "n.",
        "definition": "A sense of injury."
    },
    {
        "word": "unaccountable",
        "partOfSpeech": "adj.",
        "definition": "Inexplicable."
    },
    {
        "word": "unaffected",
        "partOfSpeech": "adj.",
        "definition": "Sincere."
    },
    {
        "word": "unanimous",
        "partOfSpeech": "adj.",
        "definition": "Sharing the same views or sentiments."
    },
    {
        "word": "unanimity",
        "partOfSpeech": "n.",
        "definition": "The state or quality of being of one mind."
    },
    {
        "word": "unavoidable",
        "partOfSpeech": "adj.",
        "definition": "Inevitable."
    },
    {
        "word": "unbearable",
        "partOfSpeech": "adj.",
        "definition": "Unendurable."
    },
    {
        "word": "unbecoming",
        "partOfSpeech": "adj.",
        "definition": "Unsuited to the wearer, place, or surroundings."
    },
    {
        "word": "unbelief",
        "partOfSpeech": "n.",
        "definition": "Doubt."
    },
    {
        "word": "unbiased",
        "partOfSpeech": "adj.",
        "definition": "Impartial, as judgment."
    },
    {
        "word": "unbridled",
        "partOfSpeech": "adj.",
        "definition": "Being without restraint."
    },
    {
        "word": "uncommon",
        "partOfSpeech": "adj.",
        "definition": "Rare."
    },
    {
        "word": "unconscionable",
        "partOfSpeech": "adj.",
        "definition": "Ridiculously or unjustly excessive."
    },
    {
        "word": "unconscious",
        "partOfSpeech": "adj.",
        "definition": "Not cognizant of objects, actions, etc."
    },
    {
        "word": "unction",
        "partOfSpeech": "n.",
        "definition": "The art of anointing as with oil."
    },
    {
        "word": "unctuous",
        "partOfSpeech": "adj.",
        "definition": "Oily."
    },
    {
        "word": "undeceive",
        "partOfSpeech": "v.",
        "definition": "To free from deception, as by apprising of the real state of affairs."
    },
    {
        "word": "undercharge",
        "partOfSpeech": "v.",
        "definition": "To make an inadequate charge for."
    },
    {
        "word": "underexposed",
        "partOfSpeech": "adj.",
        "definition": "Insufficiently exposed for proper or full development, as negatives in photography."
    },
    {
        "word": "undergarment",
        "partOfSpeech": "n.",
        "definition": "A garment to be worn under the ordinary outer garments."
    },
    {
        "word": "underman",
        "partOfSpeech": "v.",
        "definition": "To equip with less than the full complement of men."
    },
    {
        "word": "undersell",
        "partOfSpeech": "v.",
        "definition": "To sell at a lower price than."
    },
    {
        "word": "undersized",
        "partOfSpeech": "adj.",
        "definition": "Of less than the customary size."
    },
    {
        "word": "underhanded",
        "partOfSpeech": "adj.",
        "definition": "Clandestinely carried on."
    },
    {
        "word": "underlie",
        "partOfSpeech": "v.",
        "definition": "To be the ground or support of."
    },
    {
        "word": "underling",
        "partOfSpeech": "n.",
        "definition": "A subordinate."
    },
    {
        "word": "undermine",
        "partOfSpeech": "v.",
        "definition": "To subvert in an underhand way."
    },
    {
        "word": "underrate",
        "partOfSpeech": "v.",
        "definition": "To undervalue."
    },
    {
        "word": "understate",
        "partOfSpeech": "v.",
        "definition": "To fail to put strongly enough, as a case."
    },
    {
        "word": "undervalue",
        "partOfSpeech": "v.",
        "definition": "To underestimate."
    },
    {
        "word": "underworld",
        "partOfSpeech": "n.",
        "definition": "Hades."
    },
    {
        "word": "underwrite",
        "partOfSpeech": "v.",
        "definition": "To issue or be party to the issue of a policy of insurance."
    },
    {
        "word": "undue",
        "partOfSpeech": "adj.",
        "definition": "More than sufficient."
    },
    {
        "word": "undulate",
        "partOfSpeech": "v.",
        "definition": "To move like a wave or in waves."
    },
    {
        "word": "undulous",
        "partOfSpeech": "adj.",
        "definition": "Resembling waves."
    },
    {
        "word": "unfavorable",
        "partOfSpeech": "adj.",
        "definition": "Adverse."
    },
    {
        "word": "ungainly",
        "partOfSpeech": "adj.",
        "definition": "Clumsy."
    },
    {
        "word": "unguent",
        "partOfSpeech": "n.",
        "definition": "Any ointment or lubricant for local application."
    },
    {
        "word": "unicellular",
        "partOfSpeech": "adj.",
        "definition": "Consisting of a single cell."
    },
    {
        "word": "univalence",
        "partOfSpeech": "n.",
        "definition": "Monovalency."
    },
    {
        "word": "unify",
        "partOfSpeech": "v.",
        "definition": "To cause to be one."
    },
    {
        "word": "unique",
        "partOfSpeech": "adj.",
        "definition": "Being the only one of its kind."
    },
    {
        "word": "unison",
        "partOfSpeech": "n.",
        "definition": "A condition of perfect agreement and accord."
    },
    {
        "word": "unisonant",
        "partOfSpeech": "adj.",
        "definition": "Being in a condition of perfect agreement and accord."
    },
    {
        "word": "Unitarian",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to a religious body that rejects the doctrine of the Trinity."
    },
    {
        "word": "unlawful",
        "partOfSpeech": "adj.",
        "definition": "Illegal."
    },
    {
        "word": "unlimited",
        "partOfSpeech": "adj.",
        "definition": "Unconstrained."
    },
    {
        "word": "unnatural",
        "partOfSpeech": "adj.",
        "definition": "Artificial."
    },
    {
        "word": "unnecessary",
        "partOfSpeech": "adj.",
        "definition": "Not essential under the circumstances."
    },
    {
        "word": "unsettle",
        "partOfSpeech": "v.",
        "definition": "To put into confusion."
    },
    {
        "word": "unsophisticated",
        "partOfSpeech": "adj.",
        "definition": "Showing inexperience."
    },
    {
        "word": "unspeakable",
        "partOfSpeech": "adj.",
        "definition": "Abominable."
    },
    {
        "word": "untimely",
        "partOfSpeech": "adj.",
        "definition": "Unseasonable."
    },
    {
        "word": "untoward",
        "partOfSpeech": "adj.",
        "definition": "Causing annoyance or hindrance."
    },
    {
        "word": "unutterable",
        "partOfSpeech": "adj.",
        "definition": "Inexpressible."
    },
    {
        "word": "unwieldy",
        "partOfSpeech": "adj.",
        "definition": "Moved or managed with difficulty, as from great size or awkward shape."
    },
    {
        "word": "unwise",
        "partOfSpeech": "adj.",
        "definition": "Foolish."
    },
    {
        "word": "unyoke",
        "partOfSpeech": "v.",
        "definition": "To separate."
    },
    {
        "word": "up-keep",
        "partOfSpeech": "n.",
        "definition": "Maintenance."
    },
    {
        "word": "upbraid",
        "partOfSpeech": "v.",
        "definition": "To reproach as deserving blame."
    },
    {
        "word": "upcast",
        "partOfSpeech": "n.",
        "definition": "A throwing upward."
    },
    {
        "word": "upheaval",
        "partOfSpeech": "n.",
        "definition": "Overthrow or violent disturbance of established order or condition."
    },
    {
        "word": "upheave",
        "partOfSpeech": "v.",
        "definition": "To raise or lift with effort."
    },
    {
        "word": "uppermost",
        "partOfSpeech": "adj.",
        "definition": "First in order of precedence."
    },
    {
        "word": "uproarious",
        "partOfSpeech": "adj.",
        "definition": "Noisy."
    },
    {
        "word": "uproot",
        "partOfSpeech": "v.",
        "definition": "To eradicate."
    },
    {
        "word": "upturn",
        "partOfSpeech": "v.",
        "definition": "To throw into confusion."
    },
    {
        "word": "urban",
        "partOfSpeech": "adj.",
        "definition": "Of, or pertaining to, or like a city."
    },
    {
        "word": "urbanity",
        "partOfSpeech": "n.",
        "definition": "Refined or elegant courtesy."
    },
    {
        "word": "urchin",
        "partOfSpeech": "n.",
        "definition": "A roguish, mischievous boy."
    },
    {
        "word": "urgency",
        "partOfSpeech": "n.",
        "definition": "The pressure of necessity."
    },
    {
        "word": "usage",
        "partOfSpeech": "n.",
        "definition": "Treatment."
    },
    {
        "word": "usurious",
        "partOfSpeech": "adj.",
        "definition": "Taking unlawful or exorbitant interest on money loaned."
    },
    {
        "word": "usurp",
        "partOfSpeech": "v.",
        "definition": "To take possession of by force."
    },
    {
        "word": "usury",
        "partOfSpeech": "n.",
        "definition": "The demanding for the use of money as a loan, a rate of interest beyond what is allowed by law. utilitarianism n . The ethical doctrine that actions are right because they are useful or of beneficial tendency."
    },
    {
        "word": "utility",
        "partOfSpeech": "n.",
        "definition": "Fitness for some desirable practical purpose."
    },
    {
        "word": "utmost",
        "partOfSpeech": "n.",
        "definition": "The greatest possible extent."
    },
    {
        "word": "vacate",
        "partOfSpeech": "v.",
        "definition": "To leave."
    },
    {
        "word": "vaccinate",
        "partOfSpeech": "v.",
        "definition": "To inoculate with vaccine virus or virus of cowpox."
    },
    {
        "word": "vacillate",
        "partOfSpeech": "v.",
        "definition": "To waver."
    },
    {
        "word": "vacuous",
        "partOfSpeech": "adj.",
        "definition": "Empty."
    },
    {
        "word": "vacuum",
        "partOfSpeech": "n.",
        "definition": "A space entirely devoid of matter."
    },
    {
        "word": "vagabond",
        "partOfSpeech": "n.",
        "definition": "A wanderer."
    },
    {
        "word": "vagrant",
        "partOfSpeech": "n.",
        "definition": "An idle wanderer."
    },
    {
        "word": "vainglory",
        "partOfSpeech": "n.",
        "definition": "Excessive, pretentious, and demonstrative vanity."
    },
    {
        "word": "vale",
        "partOfSpeech": "n.",
        "definition": "Level or low land between hills."
    },
    {
        "word": "valediction",
        "partOfSpeech": "n.",
        "definition": "A bidding farewell."
    },
    {
        "word": "valedictorian",
        "partOfSpeech": "n.",
        "definition": "Student who delivers an address at graduating exercises of an educational institution."
    },
    {
        "word": "valedictory",
        "partOfSpeech": "n.",
        "definition": "A parting address."
    },
    {
        "word": "valid",
        "partOfSpeech": "adj.",
        "definition": "Founded on truth."
    },
    {
        "word": "valorous",
        "partOfSpeech": "adj.",
        "definition": "Courageous."
    },
    {
        "word": "vapid",
        "partOfSpeech": "adj.",
        "definition": "Having lost sparkling quality and flavor."
    },
    {
        "word": "vaporizer",
        "partOfSpeech": "n.",
        "definition": "An atomizer."
    },
    {
        "word": "variable",
        "partOfSpeech": "adj.",
        "definition": "Having a tendency to change."
    },
    {
        "word": "variance",
        "partOfSpeech": "n.",
        "definition": "Change."
    },
    {
        "word": "variant",
        "partOfSpeech": "n.",
        "definition": "A thing that differs from another in form only, being the same in essence or substance."
    },
    {
        "word": "variation",
        "partOfSpeech": "n.",
        "definition": "Modification."
    },
    {
        "word": "variegate",
        "partOfSpeech": "v.",
        "definition": "To mark with different shades or colors."
    },
    {
        "word": "vassal",
        "partOfSpeech": "n.",
        "definition": "A slave or bondman."
    },
    {
        "word": "vaudeville",
        "partOfSpeech": "n.",
        "definition": "A variety show."
    },
    {
        "word": "vegetal",
        "partOfSpeech": "adj.",
        "definition": "Of or pertaining to plants."
    },
    {
        "word": "vegetarian",
        "partOfSpeech": "n.",
        "definition": "One who believes in the theory that man's food should be exclusively vegetable."
    },
    {
        "word": "vegetate",
        "partOfSpeech": "v.",
        "definition": "To live in a monotonous, passive way without exercise of the mental faculties."
    },
    {
        "word": "vegetation",
        "partOfSpeech": "n.",
        "definition": "Plant-life in the aggregate."
    },
    {
        "word": "vegetative",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to the process of plant-life."
    },
    {
        "word": "vehement",
        "partOfSpeech": "adj.",
        "definition": "Very eager or urgent."
    },
    {
        "word": "velocity",
        "partOfSpeech": "n.",
        "definition": "Rapid motion."
    },
    {
        "word": "velvety",
        "partOfSpeech": "adj.",
        "definition": "Marked by lightness and softness."
    },
    {
        "word": "venal",
        "partOfSpeech": "adj.",
        "definition": "Mercenary, corrupt."
    },
    {
        "word": "vendible",
        "partOfSpeech": "adj.",
        "definition": "Marketable."
    },
    {
        "word": "vendition",
        "partOfSpeech": "n.",
        "definition": "The act of selling."
    },
    {
        "word": "vendor",
        "partOfSpeech": "n.",
        "definition": "A seller."
    },
    {
        "word": "veneer",
        "partOfSpeech": "n.",
        "definition": "Outside show or elegance."
    },
    {
        "word": "venerable",
        "partOfSpeech": "adj.",
        "definition": "Meriting or commanding high esteem."
    },
    {
        "word": "venerate",
        "partOfSpeech": "v.",
        "definition": "To cherish reverentially."
    },
    {
        "word": "venereal",
        "partOfSpeech": "adj.",
        "definition": "Pertaining to or proceeding from sexual intercourse."
    },
    {
        "word": "venial",
        "partOfSpeech": "adj.",
        "definition": "That may be pardoned or forgiven, a forgivable sin."
    },
    {
        "word": "venison",
        "partOfSpeech": "n.",
        "definition": "The flesh of deer."
    },
    {
        "word": "venom",
        "partOfSpeech": "n.",
        "definition": "The poisonous fluid that certain animals secrete."
    },
    {
        "word": "venous",
        "partOfSpeech": "adj.",
        "definition": "Of, pertaining to, or contained or carried in a vein or veins."
    },
    {
        "word": "veracious",
        "partOfSpeech": "adj.",
        "definition": "Habitually disposed to speak the truth."
    },
    {
        "word": "veracity",
        "partOfSpeech": "n.",
        "definition": "Truthfulness."
    },
    {
        "word": "verbatim",
        "partOfSpeech": "adv.",
        "definition": "Word for word."
    },
    {
        "word": "verbiage",
        "partOfSpeech": "n.",
        "definition": "Use of many words without necessity."
    },
    {
        "word": "verbose",
        "partOfSpeech": "adj.",
        "definition": "Wordy."
    },
    {
        "word": "verdant",
        "partOfSpeech": "adj.",
        "definition": "Green with vegetation."
    },
    {
        "word": "verification",
        "partOfSpeech": "n.",
        "definition": "The act of proving to be true, exact, or accurate."
    },
    {
        "word": "verify",
        "partOfSpeech": "v.",
        "definition": "To prove to be true, exact, or accurate."
    },
    {
        "word": "verily",
        "partOfSpeech": "adv.",
        "definition": "In truth."
    },
    {
        "word": "verity",
        "partOfSpeech": "n.",
        "definition": "Truth."
    },
    {
        "word": "vermin",
        "partOfSpeech": "n.",
        "definition": "A noxious or troublesome animal."
    },
    {
        "word": "vernacular",
        "partOfSpeech": "n.",
        "definition": "The language of one's country."
    },
    {
        "word": "vernal",
        "partOfSpeech": "adj.",
        "definition": "Belonging to or suggestive of the spring."
    },
    {
        "word": "versatile",
        "partOfSpeech": "adj.",
        "definition": "Having an aptitude for applying oneself to new and varied ta sks or to various subjects."
    },
    {
        "word": "version",
        "partOfSpeech": "n.",
        "definition": "A description or report of something as modified by one's character or opinion."
    },
    {
        "word": "vertex",
        "partOfSpeech": "n.",
        "definition": "Apex."
    },
    {
        "word": "vertical",
        "partOfSpeech": "adj.",
        "definition": "Lying or directed perpendicularly to the horizon."
    },
    {
        "word": "vertigo",
        "partOfSpeech": "n.",
        "definition": "Dizziness."
    },
    {
        "word": "vestige",
        "partOfSpeech": "n.",
        "definition": "A visible trace, mark, or impression, of something absent, lost, or gone."
    },
    {
        "word": "vestment",
        "partOfSpeech": "n.",
        "definition": "Clothing or covering."
    },
    {
        "word": "veto",
        "partOfSpeech": "n.",
        "definition": "The constitutional right in a chief executive of refusing to approve an enactment."
    },
    {
        "word": "vicarious",
        "partOfSpeech": "adj.",
        "definition": "Suffered or done in place of or for the sake of another."
    },
    {
        "word": "viceroy",
        "partOfSpeech": "n.",
        "definition": "A ruler acting with royal authority in place of the sovereign in a colony or province."
    },
    {
        "word": "vicissitude",
        "partOfSpeech": "n.",
        "definition": "A change, especially a complete change, of condition or circumstances, as of fortune."
    },
    {
        "word": "vie",
        "partOfSpeech": "v.",
        "definition": "To contend."
    },
    {
        "word": "vigilance",
        "partOfSpeech": "n.",
        "definition": "Alert and intent mental watchfulness in guarding against danger."
    },
    {
        "word": "vigilant",
        "partOfSpeech": "adj.",
        "definition": "Being on the alert to discover and ward off danger or insure safety."
    },
    {
        "word": "vignette",
        "partOfSpeech": "n.",
        "definition": "A picture having a background or that is shaded off gradually."
    },
    {
        "word": "vincible",
        "partOfSpeech": "adj.",
        "definition": "Conquerable."
    },
    {
        "word": "vindicate",
        "partOfSpeech": "v.",
        "definition": "To prove true, right, or real."
    },
    {
        "word": "vindicatory",
        "partOfSpeech": "adj.",
        "definition": "Punitive."
    },
    {
        "word": "vindicative",
        "partOfSpeech": "adj.",
        "definition": "Revengeful."
    },
    {
        "word": "vinery",
        "partOfSpeech": "n.",
        "definition": "A greenhouse for grapes."
    },
    {
        "word": "viol",
        "partOfSpeech": "n.",
        "definition": "A stringed instrument of the violin class."
    },
    {
        "word": "viola",
        "partOfSpeech": "n.",
        "definition": "A musical instrument somewhat larger than a violin."
    },
    {
        "word": "violator",
        "partOfSpeech": "n.",
        "definition": "One who transgresses."
    },
    {
        "word": "violation",
        "partOfSpeech": "n.",
        "definition": "Infringement."
    },
    {
        "word": "violoncello",
        "partOfSpeech": "n.",
        "definition": "A stringed instrument held between the player's knees."
    },
    {
        "word": "virago",
        "partOfSpeech": "n.",
        "definition": "A bold, impudent, turbulent woman."
    },
    {
        "word": "virile",
        "partOfSpeech": "adj.",
        "definition": "Masculine."
    },
    {
        "word": "virtu",
        "partOfSpeech": "n.",
        "definition": "Rare, curious, or beautiful quality."
    },
    {
        "word": "virtual",
        "partOfSpeech": "adj.",
        "definition": "Being in essence or effect, but not in form or appearance."
    },
    {
        "word": "virtuoso",
        "partOfSpeech": "n.",
        "definition": "A master in the technique of some particular fine art."
    },
    {
        "word": "virulence",
        "partOfSpeech": "n.",
        "definition": "Extreme poisonousness."
    },
    {
        "word": "virulent",
        "partOfSpeech": "adj.",
        "definition": "Exceedingly noxious or deleterious."
    },
    {
        "word": "visage",
        "partOfSpeech": "n.",
        "definition": "The face, countenance, or look of a person."
    },
    {
        "word": "viscount",
        "partOfSpeech": "n.",
        "definition": "In England, a title of nobility, ranking fourth in the order of British peerage."
    },
    {
        "word": "vista",
        "partOfSpeech": "n.",
        "definition": "A view or prospect."
    },
    {
        "word": "visual",
        "partOfSpeech": "adj.",
        "definition": "Perceptible by sight."
    },
    {
        "word": "visualize",
        "partOfSpeech": "v.",
        "definition": "To give pictorial vividness to a mental representation."
    },
    {
        "word": "vitality",
        "partOfSpeech": "n.",
        "definition": "The state or quality of being necessary to existence or continuance."
    },
    {
        "word": "vitalize",
        "partOfSpeech": "v.",
        "definition": "To endow with life or energy."
    },
    {
        "word": "vitiate",
        "partOfSpeech": "v.",
        "definition": "To contaminate."
    },
    {
        "word": "vituperable",
        "partOfSpeech": "adj.",
        "definition": "Deserving of censure."
    },
    {
        "word": "vivacity",
        "partOfSpeech": "n.",
        "definition": "Liveliness."
    },
    {
        "word": "vivify",
        "partOfSpeech": "v.",
        "definition": "To endue with life."
    },
    {
        "word": "vivisection",
        "partOfSpeech": "n.",
        "definition": "The dissection of a living animal."
    },
    {
        "word": "vocable",
        "partOfSpeech": "n.",
        "definition": "a word, especially one regarded in relation merely to its qualities of sound."
    },
    {
        "word": "vocative",
        "partOfSpeech": "adj.",
        "definition": "Of or pertaining to the act of calling."
    },
    {
        "word": "vociferance",
        "partOfSpeech": "n.",
        "definition": "The quality of making a clamor."
    },
    {
        "word": "vociferate",
        "partOfSpeech": "v.",
        "definition": "To utter with a loud and vehement voice."
    },
    {
        "word": "vociferous",
        "partOfSpeech": "adj.",
        "definition": "Making a loud outcry."
    },
    {
        "word": "vogue",
        "partOfSpeech": "n.",
        "definition": "The prevalent way or fashion."
    },
    {
        "word": "volant",
        "partOfSpeech": "adj.",
        "definition": "Flying or able to fly."
    },
    {
        "word": "volatile",
        "partOfSpeech": "adj.",
        "definition": "Changeable."
    },
    {
        "word": "volition",
        "partOfSpeech": "n.",
        "definition": "An act or exercise of will."
    },
    {
        "word": "volitive",
        "partOfSpeech": "adj.",
        "definition": "Exercising the will."
    },
    {
        "word": "voluble",
        "partOfSpeech": "adj.",
        "definition": "Having great fluency in speaking."
    },
    {
        "word": "voluptuous",
        "partOfSpeech": "adj.",
        "definition": "having fullness of beautiful form, as a woman, with or without sensuous o r sensual quality."
    },
    {
        "word": "voracious",
        "partOfSpeech": "adj.",
        "definition": "Eating with greediness or in very large quantities."
    },
    {
        "word": "vortex",
        "partOfSpeech": "n.",
        "definition": "A mass of rotating or whirling fluid, especially when sucked spirally toward the center."
    },
    {
        "word": "votary",
        "partOfSpeech": "adj.",
        "definition": "Consecrated by a vow or promise."
    },
    {
        "word": "votive",
        "partOfSpeech": "adj.",
        "definition": "Dedicated by a vow."
    },
    {
        "word": "vulgarity",
        "partOfSpeech": "n.",
        "definition": "Lack of refinement in conduct or speech."
    },
    {
        "word": "vulnerable",
        "partOfSpeech": "adj.",
        "definition": "Capable of receiving injuries."
    },
    {
        "word": "waif",
        "partOfSpeech": "n.",
        "definition": "A homeless, neglected wanderer."
    },
    {
        "word": "waistcoat",
        "partOfSpeech": "n.",
        "definition": "A vest."
    },
    {
        "word": "waive",
        "partOfSpeech": "v.",
        "definition": "To relinquish, especially temporarily, as a right or claim."
    },
    {
        "word": "wampum",
        "partOfSpeech": "n.",
        "definition": "Beads strung on threads, formerly used among the American Indians as currency."
    },
    {
        "word": "wxane",
        "partOfSpeech": "v.",
        "definition": "To diminish in size and brilliancy."
    },
    {
        "word": "wantonness",
        "partOfSpeech": "n.",
        "definition": "Recklessness."
    },
    {
        "word": "warlike",
        "partOfSpeech": "adj.",
        "definition": "Belligerent."
    },
    {
        "word": "wavelet",
        "partOfSpeech": "n.",
        "definition": "A ripple."
    },
    {
        "word": "weak-kneed",
        "partOfSpeech": "adj.",
        "definition": "Without resolute purpose or energy."
    },
    {
        "word": "weal",
        "partOfSpeech": "n.",
        "definition": "Well-being."
    },
    {
        "word": "wean",
        "partOfSpeech": "v.",
        "definition": "To transfer (the young) from dependence on mother's milk to another form of nourishment."
    },
    {
        "word": "wearisome",
        "partOfSpeech": "adj.",
        "definition": "Fatiguing."
    },
    {
        "word": "wee",
        "partOfSpeech": "adj.",
        "definition": "Very small."
    },
    {
        "word": "well-bred",
        "partOfSpeech": "adj.",
        "definition": "Of good ancestry."
    },
    {
        "word": "well-doer",
        "partOfSpeech": "n.",
        "definition": "A performer of moral and social duties."
    },
    {
        "word": "well-to-do",
        "partOfSpeech": "adj.",
        "definition": "In prosperous circumstances."
    },
    {
        "word": "whereabouts",
        "partOfSpeech": "n.",
        "definition": "The place in or near which a person or thing is."
    },
    {
        "word": "whereupon",
        "partOfSpeech": "adv.",
        "definition": "After which."
    },
    {
        "word": "wherever",
        "partOfSpeech": "adv.",
        "definition": "In or at whatever place."
    },
    {
        "word": "wherewith",
        "partOfSpeech": "n.",
        "definition": "The necessary means or resources."
    },
    {
        "word": "whet",
        "partOfSpeech": "v.",
        "definition": "To make more keen or eager."
    },
    {
        "word": "whimsical",
        "partOfSpeech": "adj.",
        "definition": "Capricious."
    },
    {
        "word": "whine",
        "partOfSpeech": "v.",
        "definition": "To utter with complaining tone."
    },
    {
        "word": "wholly",
        "partOfSpeech": "adv.",
        "definition": "Completely."
    },
    {
        "word": "wield",
        "partOfSpeech": "v.",
        "definition": "To use, control, or manage, as a weapon, or instrument, especially with full command."
    },
    {
        "word": "wile",
        "partOfSpeech": "n.",
        "definition": "An act or a means of cunning deception."
    },
    {
        "word": "winsome",
        "partOfSpeech": "adj.",
        "definition": "Attractive."
    },
    {
        "word": "wintry",
        "partOfSpeech": "adj.",
        "definition": "Lacking warmth of manner."
    },
    {
        "word": "wiry",
        "partOfSpeech": "adj.",
        "definition": "Thin, but tough and sinewy."
    },
    {
        "word": "witchcraft",
        "partOfSpeech": "n.",
        "definition": "Sorcery."
    },
    {
        "word": "witless",
        "partOfSpeech": "adj.",
        "definition": "Foolish, indiscreet, or silly."
    },
    {
        "word": "witling",
        "partOfSpeech": "n.",
        "definition": "A person who has little understanding."
    },
    {
        "word": "witticism",
        "partOfSpeech": "n.",
        "definition": "A witty, brilliant, or original saying or sentiment."
    },
    {
        "word": "wittingly",
        "partOfSpeech": "adv.",
        "definition": "With knowledge and by design."
    },
    {
        "word": "wizen",
        "partOfSpeech": "v.",
        "definition": "To become or cause to become withered or dry."
    },
    {
        "word": "wizen-faced",
        "partOfSpeech": "adj.",
        "definition": "Having a shriveled face."
    },
    {
        "word": "working-man",
        "partOfSpeech": "n.",
        "definition": "One who earns his bread by manual labor."
    },
    {
        "word": "workmanlike",
        "partOfSpeech": "adj.",
        "definition": "Like or befitting a skilled workman."
    },
    {
        "word": "workmanship",
        "partOfSpeech": "n.",
        "definition": "The art or skill of a workman."
    },
    {
        "word": "wrangle",
        "partOfSpeech": "v.",
        "definition": "To maintain by noisy argument or dispute."
    },
    {
        "word": "wreak",
        "partOfSpeech": "v.",
        "definition": "To inflict, as a revenge or punishment."
    },
    {
        "word": "wrest",
        "partOfSpeech": "v.",
        "definition": "To pull or force away by or as by violent twisting or wringing."
    },
    {
        "word": "wretchedness",
        "partOfSpeech": "n.",
        "definition": "Extreme misery or unhappiness."
    },
    {
        "word": "writhe",
        "partOfSpeech": "v.",
        "definition": "To twist the body, face, or limbs or as in pain or distress."
    },
    {
        "word": "writing",
        "partOfSpeech": "n.",
        "definition": "The act or art of tracing or inscribing on a surface letters or ideographs."
    },
    {
        "word": "wry",
        "partOfSpeech": "adj.",
        "definition": "Deviating from that which is proper or right."
    },
    {
        "word": "yearling",
        "partOfSpeech": "n.",
        "definition": "A young animal past its first year and not yet two years old."
    },
    {
        "word": "zealot",
        "partOfSpeech": "n.",
        "definition": "One who espouses a cause or pursues an object in an immoderately partisan manner."
    },
    {
        "word": "zeitgeist",
        "partOfSpeech": "n.",
        "definition": "The intellectual and moral tendencies that characterize any age or epoch."
    },
    {
        "word": "zenith",
        "partOfSpeech": "n.",
        "definition": "The culminating-point of prosperity, influence, or greatness."
    },
    {
        "word": "zephyr",
        "partOfSpeech": "n.",
        "definition": "Any soft, gentle wind."
    },
    {
        "word": "zodiac",
        "partOfSpeech": "n.",
        "definition": "An imaginary belt encircling the heavens within which are the larger planets."
    }
];

export default collegiateWords;
