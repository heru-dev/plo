/* PLO-PWA 2.0.0-beta.10-pwa.1 */

"use strict";
const WORDS = {"hf": ["search", "information", "site", "contact", "view", "click", "service", "price", "date", "state", "data", "product", "system", "policy", "available", "copyright", "support", "message", "software", "video", "review", "order", "privacy", "company", "general", "university", "january", "management", "hotel", "item", "international", "store", "report", "member", "local", "office", "education", "national", "design", "internet", "address", "community", "phone", "subject", "forum", "code", "special", "index", "being", "sign", "file", "link", "technology", "south", "project", "version", "section", "security", "county", "photo", "game", "power", "care", "network", "total", "following", "access", "north", "current", "history", "size", "personal", "guide", "shop", "directory", "board", "location", "rate", "return", "account", "level", "digital", "profile", "previous", "image", "department", "title", "description", "insurance", "property", "class", "money", "quality", "private", "visit", "save", "reply", "customer", "december", "compare", "include", "college", "value", "article", "card", "provide", "source", "author", "print", "process", "room", "stock", "credit", "join", "science", "advanced", "west", "team", "estate", "select", "thread", "category", "gallery", "table", "register", "june", "october", "november", "market", "library", "action", "series", "model", "human", "provided", "second", "movie", "march", "september", "july", "medical", "application", "cart", "staff", "feedback", "april", "complete", "topic", "comment", "financial", "standard", "mobile", "blog", "party", "payment", "equipment", "student", "legal", "recent", "park", "side", "memory", "performance", "social", "august", "quote", "sell", "experience", "create", "important", "east", "single", "club", "additional", "road", "gift", "status", "browse", "issue", "range", "building", "court", "february", "result", "audio", "offer", "event", "release", "analysis", "china", "possible", "professional", "month", "future", "space", "committee", "meeting", "enter", "share", "similar", "garden", "reference", "learning", "energy", "delivery", "popular", "term", "film", "journal", "president", "notice", "original", "radio", "cell", "council", "track", "entertainment", "agreement", "format", "safety", "trade", "edition", "association", "green", "common", "drive", "specific", "gold", "living", "collection", "short", "display", "limited", "means", "director", "daily", "beach", "past", "natural", "period", "database", "official", "average", "technical", "window", "region", "island", "record", "direct", "conference", "environment", "district", "calendar", "style", "statement", "update", "resource", "present", "document", "material", "federal", "final", "adult", "centre", "cheap", "finance", "mark", "rock", "individual", "plus", "auto", "cover", "edit", "function", "fact", "unit", "global", "economic", "subscribe", "submit", "amount", "watch", "bank", "risk", "production", "commercial", "weight", "town", "knowledge", "magazine", "error", "camera", "construction", "golf", "receive", "domain", "chapter", "loan", "beauty", "manager", "position", "sort", "step", "engineering", "simple", "quick", "license", "friday", "lake", "annual", "basic", "church", "method", "purchase", "active", "response", "practice", "hardware", "figure", "holiday", "chat", "writing", "speed", "loss", "brand", "discount", "remember", "yellow", "political", "increase", "advertise", "kingdom", "base", "stuff", "storage", "entry", "stay", "summary", "growth", "agency", "king", "monday", "activity", "copy", "drug", "western", "force", "cash", "employment", "overall", "river", "commission", "package", "engine", "port", "album", "stop", "administration", "institute", "screen", "exchange", "electronic", "continue", "season", "apply", "condition", "effective", "organization", "effect", "sunday", "selection", "menu", "volume", "mortgage", "silver", "corporation", "inside", "solution", "mature", "addition", "supply", "certain", "executive", "lower", "necessary", "union", "jewelry", "clothing", "particular", "fine", "bush", "advice", "career", "military", "decision", "huge", "woman", "middle", "cable", "division", "tuesday", "object", "appropriate", "length", "nice", "score", "statistics", "client", "capital", "sample", "investment", "saturday", "christmas", "band", "flash", "thursday", "airport", "foreign", "artist", "outside", "furniture", "channel", "mode", "structure", "fund", "summer", "allow", "contract", "button", "super", "male", "matter", "custom", "multiple", "editor", "industrial", "potential", "song", "focus", "fall", "female", "responsible", "primary", "cancer", "foundation", "voice", "friendly", "schedule", "communication", "purpose", "feature", "police", "independent", "approach", "brown", "physical", "hill", "medicine", "deal", "glass", "happy", "safe", "unique", "survey", "prior", "telephone", "sport", "ready", "feed", "population", "regular", "secure", "navigation", "therefore", "simply", "evidence", "station", "christian", "round", "favorite", "understand", "option", "master", "valley", "blood", "worldwide", "improve", "connection", "hall", "impact", "transfer", "introduction", "kitchen", "strong", "wedding", "hospital", "ship", "accommodation", "disease", "excellent", "perfect", "hair", "opportunity", "classic", "basis", "command", "express", "award", "ensure", "wall", "extra", "especially", "interface", "budget", "success", "maximum", "operation", "beautiful", "wine", "vote", "forward", "significant", "owner", "retail", "directly", "housing", "bring", "catalog", "authority", "traffic", "programme", "input", "strategy", "agent", "valid", "modern", "senior", "door", "grand", "trial", "charge", "cool", "normal", "enterprise", "entire", "leading", "metal", "positive", "opinion", "football", "abstract", "output", "likely", "alternative", "responsibility", "resolution", "guest", "publication", "trust", "session", "republic", "vacation", "century", "academic", "assistance", "skin", "ring", "grade", "mountain", "filter", "vehicle", "consider", "northern", "panel", "floor", "match", "default", "require", "outdoor", "deep", "rest", "protein", "pool", "politics", "partner", "faculty", "membership", "mission", "string", "sense", "pack", "stage", "internal", "goods", "born", "race", "background", "target", "except", "character", "maintenance", "ability", "pretty", "southern", "winter", "battery", "youth", "pressure", "debt", "medium", "core", "wood", "studio", "reader", "virtual", "device", "rent", "remote", "dark", "external", "apple", "regarding", "theory", "remove", "surface", "minimum", "visual", "host", "variety", "manual", "block", "repair", "fair", "civil", "steel", "understanding", "wrong", "finally", "sector", "capacity", "electric", "officer", "driver", "dead", "respect", "restaurant", "trip", "worth", "teacher", "relationship", "farm", "peace", "campus", "creative", "coast", "benefit", "progress", "lord", "grant", "agree", "fiction", "sometimes", "museum", "transport", "interesting", "wife", "former", "zone", "complex", "flat", "flow", "literature", "respective", "parent", "setting", "scale", "stand", "economy", "helpful", "monthly", "critical", "frame", "musical", "definition", "secretary", "path", "chief", "bottom", "detail", "royal", "clean", "switch", "relevant", "justice", "bible", "basket", "weekly", "installation", "demand", "suite", "square", "attention", "advance", "skip", "diet", "army", "auction", "gear", "difference", "correct", "nation", "piece", "firm", "species", "module", "resort", "facility", "random", "certificate", "minister", "motion", "fashion", "monitor", "forest", "couple", "vision", "ending", "accept", "naked", "goal", "successful", "wind", "situation", "highly", "emergency", "currency", "leather", "determine", "temperature", "palm", "actual", "historical", "stone", "commerce", "difficult", "scientific", "village", "amateur", "coffee", "oral", "poster", "edge", "root", "pink", "balance", "graduate", "shot", "architecture", "initial", "label", "recommend", "league", "waste", "optional", "dictionary", "chair", "effort", "phase", "fantasy", "motor", "context", "install", "shirt", "foot", "mass", "crime", "count", "breast", "religion", "claim", "permission", "surgery", "patch", "heat", "wild", "generation", "miss", "chemical", "doctor", "task", "reduce", "component", "enable", "exercise", "guarantee", "soft", "flight", "congress", "fuel", "walk", "paperback", "wait", "pocket", "saint", "rose", "freedom", "argument", "competition", "joint", "premium", "fresh", "attorney", "upgrade", "factor", "stream", "hearing", "eastern", "therapy", "upper", "prime", "limit", "quantity", "urban", "essential", "platform", "load", "affiliate", "labor", "heavy", "recovery", "merchant", "comprehensive", "expert", "universal", "protect", "drop", "solid", "orange", "prevent", "theme", "rich", "campaign", "marine", "improvement", "guitar", "finding", "spirit", "challenge", "acceptance", "hire", "branch", "magic", "mount", "smart", "avoid", "manage", "corner", "rank", "element", "birth", "virus", "abuse", "separate", "quarter", "procedure", "leadership", "define", "religious", "breakfast", "column", "faith", "chain", "identify", "avenue", "missing", "domestic", "comparison", "mental", "sequence", "inch", "opening", "damage", "reserve", "plastic", "produce", "snow", "truth", "counter", "failure", "weekend", "camp", "bridge", "native", "movement", "baseball", "approval", "draft", "chart", "equal", "adventure", "profit", "assistant", "variable", "expect", "yesterday", "workshop", "extension", "golden", "senate", "brother", "gene", "portable", "electrical", "applicable", "disc", "pattern", "boat", "laser", "sponsor", "classical", "direction", "basketball", "delete", "evening", "assembly", "nuclear", "mouse", "signal", "criminal", "brain", "powerful", "false", "cast", "personnel", "soul", "promote", "carry", "flag", "advantage", "maintain", "priority", "graphic", "atom", "brief", "anonymous", "iron", "straight", "script", "void", "alert", "interview", "framework", "disk", "handle", "vice", "associate", "behavior", "enlarge", "revenue", "measure", "duty", "gain", "festival", "laboratory", "lack", "depth", "laptop", "explore", "concept", "eligible", "reality", "origin", "destination", "intelligence", "route", "frank", "zoom", "blow", "battle", "speak", "clip", "editorial", "expression", "speech", "wire", "rural", "replacement", "tape", "judge", "economics", "acid", "cent", "compatible", "fight", "apartment", "speaker", "obtain", "recreation", "remain", "marriage", "roll", "secret", "bath", "negative", "theater", "perform", "translation", "injury", "ministry", "lawyer", "married", "proposal", "birthday", "assist", "conduct", "legislation", "jazz", "wear", "ultimate", "representative", "frequency", "minor", "finish", "rare", "extreme", "forecast", "cycle", "contain", "accuracy", "rise", "sleep", "pharmacy", "static", "scene", "lady", "crystal", "famous", "chairman", "violence", "drink", "academy", "dynamic", "gender", "permanent", "agriculture", "portfolio", "practical", "infrastructure", "exclusive", "seat", "philosophy", "regulation", "reduction", "nutrition", "junior", "toll", "cape", "meaning", "secondary", "wonderful", "ticket", "guess", "soccer", "import", "presence", "instant", "automatic", "majority", "christ", "ahead", "moon", "scheme", "manner", "combination", "despite", "strength", "turkey", "proper", "convention", "principal", "daughter", "comfort", "appeal", "cruise", "bonus", "beat", "household", "achieve", "dress", "dealer", "contemporary", "nearby", "exposure", "signature", "refer", "provision", "clothes", "luxury", "certainly", "newspaper", "circuit", "layer", "slow", "removal", "liability", "trademark", "mostly", "spot", "spend", "factory", "interior", "optical", "relative", "clock", "identity", "conversion", "feeling", "reasonable", "serial", "relief", "influence", "ratio", "importance", "rain", "planet", "recipe", "permit", "proof", "prescription", "instance", "hole", "ride", "bureau", "represent", "conservation", "pair", "ideal", "dinner", "stress", "cream", "discover", "evil", "aware", "shape", "evolution", "remains", "operator", "encyclopedia", "usage", "census", "peak", "competitive", "exist", "wheel", "transit", "salt", "compact", "poetry", "angel", "bell", "preparation", "attempt", "accordance", "width", "noise", "forget", "array", "accurate", "climate", "alcohol", "instruction", "sister", "establish", "extent", "sharp", "lane", "paragraph", "compensation", "export", "aircraft", "conflict", "employer", "occur", "percentage", "describe", "concern", "heritage", "immediate", "trouble", "spread", "coach", "expand", "audience", "participate", "plug", "specialist", "cook", "affect", "virgin", "institution", "plate", "indicate", "favourite", "transmission", "organic", "seek", "concerning", "equivalent", "chemistry", "neighborhood", "agenda", "curriculum", "logic", "prince", "circle", "soil", "psychology", "identification", "elementary", "respond", "plain", "exit", "launch", "holy", "guidance", "trail", "symbol", "highway", "dean", "poll", "fiscal", "celebrity", "bond", "appendix", "notify", "chocolate", "portion", "scope", "cotton", "requirement", "biology", "dental", "border", "ancient", "debate", "biography", "leisure", "learned", "notebook", "historic", "husband", "crazy", "concert", "efficiency", "comedy", "efficient", "linear", "specialty", "carrier", "constant", "visa", "mouth", "reflect", "pure", "deliver", "fruit", "reform", "lens", "discovery", "draw", "assume", "confidence", "alliance", "confirm", "warm", "engineer", "consistent", "replace", "inventory", "organisation", "objective", "sugar", "crew", "stick", "relation", "genre", "slide", "volunteer", "rear", "democratic", "enhance", "exact", "bound", "parameter", "formal", "contribute", "lock", "storm", "bowl", "supreme", "recognition", "tank", "estimate", "encourage", "navy", "cancel", "territory", "transaction", "paint", "delay", "pilot", "outlet", "continuous", "initiative", "novel", "episode", "dish", "bulletin", "modify", "painting", "extensive", "universe", "candidate", "patent", "slot", "perspective", "lodge", "messenger", "mirror", "consideration", "catalogue", "hate", "terminal", "behalf", "liquid", "rice", "loop", "salary", "reservation", "saving", "empire", "resume", "prepare", "illegal", "expansion", "vary", "premier", "tomorrow", "milk", "decide", "consent", "drama", "downtown", "keyboard", "contest", "boot", "suitable", "audit", "push", "chamber", "muscle", "implement", "typical", "tower", "chicken", "temporary", "attend", "shower", "tonight", "dear", "sufficient", "shell", "province", "catholic", "governor", "beer", "contribution", "formula", "constitution", "solar", "catch", "reliable", "northwest", "doubt", "earn", "classroom", "democracy", "merchandise", "resistance", "memorial", "visitor", "twin", "forth", "insert", "drawing", "transition", "romance", "instrument", "split", "heaven", "pregnant", "classification", "physician", "bargain", "spiritual", "diabetes", "suit", "shift", "chip", "flexible", "numerous", "satisfaction", "superior", "cartoon", "intellectual", "carbon", "comfortable", "magnetic", "crisis", "outlook", "massive", "treat", "poverty", "echo", "experimental", "revolution", "mystery", "dependent", "mechanical", "journey", "banner", "charter", "acquisition", "rapid", "reverse", "deposit", "seminar", "specify", "sensitive", "concrete", "pulse", "technique", "calculate", "broadcast", "anniversary", "strip", "specification", "pearl", "accident", "accessory", "resident", "plot", "possibly", "airline", "regard", "pump", "strike", "consumption", "narrow", "afternoon", "threat", "consultant", "ownership", "castle", "antique", "residence", "density", "strange", "statistical", "mention", "innovation", "grey", "parallel", "operate", "bold", "bathroom", "stable", "opera", "lesson", "cinema", "asset", "scan", "blank", "severe", "generate", "humor", "exception", "duration", "bulk", "fabric", "tight", "contrast", "expensive", "capture", "plane", "seed", "desire", "expertise", "mechanism", "jewellery", "welfare", "peer", "eventually", "bottle", "rubber", "conclusion"], "lf": ["abandon", "abdomen", "abide", "abnormal", "aboard", "abolish", "abound", "abroad", "abrupt", "absence", "absent", "absolute", "absorb", "absurd", "abundance", "abundant", "accelerate", "accent", "accidental", "acclaim", "accommodate", "accompany", "accomplish", "accord", "accordingly", "accountant", "accumulate", "accuse", "accustom", "accustomed", "ache", "acknowledge", "acquaint", "acquaintance", "acquire", "acre", "acrobat", "activate", "actor", "actress", "acute", "adapt", "addict", "adequate", "adhere", "adjacent", "adjective", "adjoin", "adjust", "administer", "admire", "admission", "admit", "adolescent", "adopt", "adore", "advent", "adverb", "adverse", "advisable", "advise", "advocate", "aerial", "aeroplane", "aesthetic", "affair", "affection", "affirm", "affluent", "afford", "afraid", "afterward", "afterwards", "aggravate", "aggressive", "agitate", "agony", "agreeable", "aisle", "alarm", "alien", "alienate", "alike", "alive", "allege", "allegiance", "alleviate", "allocate", "allowance", "alloy", "ally", "alongside", "aloud", "alphabet", "alter", "alternate", "altitude", "altogether", "aluminium", "aluminum", "amaze", "ambassador", "ambiguous", "ambition", "ambitious", "ambulance", "amend", "amiable", "amid", "ample", "amplifier", "amplify", "amuse", "analog", "analogue", "analogy", "analyse", "analytic", "analytical", "analyze", "ancestor", "anchor", "anecdote", "anger", "angle", "angry", "anguish", "ankle", "announce", "annoy", "antenna", "anticipate", "anxiety", "anxious", "anyhow", "apart", "ape", "apologise", "apology", "appal", "appall", "apparatus", "apparent", "appearance", "appetite", "applaud", "applause", "appliance", "appoint", "appointment", "appraisal", "appreciate", "approve", "approximate", "apt", "arbitrary", "arch", "archaeology", "archeology", "architect", "argue", "arise", "arithmetic", "arouse", "arrange", "arrest", "arrival", "arrogant", "arrow", "artery", "articulate", "artificial", "artistic", "ascend", "ascertain", "ash", "ashamed", "ashore", "aside", "asleep", "aspect", "aspire", "assassinate", "assault", "assemble", "assert", "assess", "assign", "assignment", "assimilate", "assumption", "assurance", "assure", "astonish", "astronaut", "astronomy", "athlete", "atmosphere", "attach", "attain", "attendance", "attendant", "attitude", "attract", "attractive", "attribute", "auditorium", "augment", "aunt", "aural", "authentic", "automation", "automobile", "autonomy", "autumn", "auxiliary", "avail", "avert", "aviation", "await", "awake", "awe", "awful", "awkward", "ax", "axe", "axis", "bachelor", "backward", "bacon", "bacterium", "badge", "badminton", "baggage", "bail", "bait", "bake", "balcony", "bald", "ballet", "balloon", "ballot", "ban", "banana", "bandage", "bang", "bankrupt", "banquet", "barbecue", "barber", "bare", "barely", "bark", "barn", "barrel", "barren", "barrier", "basement", "basin", "bat", "batch", "bathe", "beam", "bean", "beard", "bearing", "beast", "bee", "beef", "beg", "behave", "behaviour", "belief", "belly", "belong", "beloved", "belt", "bench", "bend", "beneath", "beneficial", "benign", "beside", "besides", "bet", "betray", "beverage", "beware", "bewilder", "bias", "biased", "bibliography", "bicycle", "bind", "biscuit", "bite", "bizarre", "blackboard", "blackmail", "blade", "blame", "blanket", "blast", "blaze", "bleak", "bleed", "blend", "bless", "blind", "bloody", "bloom", "blossom", "blouse", "blueprint", "blunder", "blunt", "blur", "blush", "boast", "boil", "bolt", "bomb", "bone", "boom", "boost", "booth", "bore", "borrow", "bosom", "botany", "bother", "bounce", "boundary", "bow", "bowel", "bowling", "boycott", "brace", "bracket", "brake", "brandy", "brass", "breach", "bread", "breadth", "breakdown", "breath", "breathe", "breed", "breeze", "bribe", "brick", "bride", "briefcase", "brilliant", "brim", "brisk", "brittle", "brochure", "bronze", "brook", "broom", "brow", "bruise", "brutal", "bubble", "bucket", "bud", "buffet", "bulb", "bull", "bullet", "bully", "bump", "bunch", "bundle", "burden", "bureaucracy", "burglar", "burn", "burst", "bury", "busy", "butcher", "butter", "butterfly", "buzz", "bypass", "cab", "cabbage", "cabin", "cabinet", "cafeteria", "cage", "cake", "calcium", "calm", "calorie", "camel", "canal", "candle", "candy", "cannon", "canoe", "canteen", "canvas", "capable", "capitalism", "capsule", "captain", "captive", "carbohydrate", "cardinal", "careful", "caress", "cargo", "carpenter", "carpet", "carriage", "carrot", "carve", "cashier", "cassette", "casual", "casualty", "catastrophe", "cater", "cathedral", "cattle", "caution", "cautious", "cave", "cease", "ceiling", "celebrate", "cellar", "cement", "cemetery", "censorship", "centigrade", "centimeter", "centimetre", "cereal", "ceremony", "certainty", "certify", "chalk", "champagne", "champion", "chancellor", "chaos", "chap", "characterise", "characteristic", "characterize", "charity", "charm", "chase", "cheat", "cheek", "cheer", "chef", "chemist", "cheque", "cherish", "cherry", "chess", "chest", "chew", "childhood", "chill", "chimney", "chin", "choke", "chop", "chorus", "chronic", "cigar", "cigaret", "circular", "circulate", "circumference", "circumstance", "circus", "cite", "citizen", "civilian", "civilisation", "civilise", "civilization", "civilize", "clap", "clarify", "clarity", "clash", "clasp", "classify", "classmate", "clause", "claw", "clay", "clergy", "clerk", "clever", "cliff", "climax", "climb", "cling", "clinic", "cloak", "clockwise", "clone", "closet", "cloth", "clothe", "cloud", "cloudy", "clue", "clumsy", "cluster", "clutch", "coal", "coalition", "coarse", "coat", "cocaine", "cock", "cognitive", "coherent", "cohesive", "coil", "coin", "coincide", "coincidence", "coke", "collaborate", "collapse", "collar", "colleague", "collect", "collective", "collide", "collision", "colonel", "colonial", "colony", "comb", "combat", "combine", "comet", "comic", "commemorate", "commence", "commend", "commit", "commodity", "commonplace", "commonwealth", "communicate", "communism", "commute", "companion", "comparable", "comparative", "compartment", "compass", "compassion", "compel", "compensate", "compete", "competent", "compile", "complain", "complaint", "complement", "complementary", "complicate", "complicated", "complication", "compliment", "comply", "compose", "composite", "composition", "compound", "comprehend", "comprehension", "compress", "comprise", "compromise", "compulsory", "compute", "comrade", "conceal", "concede", "conceive", "concentrate", "concentration", "conception", "concession", "concise", "conclude", "condemn", "condense", "conductor", "confer", "confess", "confident", "confidential", "confine", "conform", "confront", "confuse", "confusion", "congratulate", "congratulation", "conjunction", "connexion", "conquer", "conquest", "conscience", "conscientious", "conscious", "consecutive", "consensus", "consequence", "consequently", "conservative", "considerable", "considerate", "consist", "console", "consolidate", "conspicuous", "conspiracy", "constituent", "constitute", "constrain", "construct", "consult", "consume", "contagious", "container", "contaminate", "contemplate", "contempt", "contend", "continent", "continual", "contradict", "contradiction", "contrary", "contrive", "controversial", "controversy", "convenience", "convenient", "conventional", "converge", "conversation", "conversely", "convert", "convey", "convict", "conviction", "convince", "cooperate", "cooperative", "coordinate", "cop", "cope", "copper", "cord", "cordial", "corn", "correlate", "correspond", "correspondence", "correspondent", "corresponding", "corridor", "corrode", "corrupt", "cosmic", "costly", "costume", "cosy", "cottage", "couch", "cough", "counsel", "counterpart", "countryside", "coupon", "courage", "courtesy", "courtyard", "cousin", "cow", "coward", "cozy", "crab", "crack", "cradle", "craft", "crane", "crash", "crawl", "creature", "credential", "credentials", "creep", "cricket", "cripple", "crisp", "criterion", "critic", "criticise", "criticism", "criticize", "crop", "crow", "crowd", "crown", "crucial", "crude", "cruel", "crush", "crust", "cry", "cube", "cucumber", "cue", "culprit", "cultivate", "cunning", "cupboard", "curb", "cure", "curiosity", "curious", "curl", "curse", "curtain", "curve", "cushion", "customary", "cyberspace", "cylinder", "dairy", "dam", "damn", "damp", "danger", "dangerous", "dare", "dash", "daunt", "dawn", "daylight", "daytime", "dazzle", "deadline", "deadly", "deaf", "debut", "decade", "decay", "deceit", "deceive", "decent", "decimal", "decisive", "deck", "declaration", "declare", "decline", "decorate", "decrease", "dedicate", "deduce", "deduct", "deem", "deer", "defeat", "defect", "defence", "defend", "defendant", "defer", "deficiency", "deficit", "definite", "defy", "degenerate", "delegate", "deliberate", "delicate", "delicious", "delight", "demonstrate", "denial", "denote", "denounce", "dense", "dentist", "deny", "depart", "departure", "depend", "dependence", "depict", "deplore", "depress", "depressed", "deprive", "deputy", "derive", "descend", "descendant", "descent", "desert", "deserve", "designate", "desirable", "desolate", "despair", "despatch", "desperate", "despise", "dessert", "destiny", "destroy", "destruction", "destructive", "detach", "detain", "detect", "detective", "detector", "deteriorate", "deviate", "devil", "devise", "dew", "diagnose", "diagram", "dial", "dialect", "dialog", "diameter", "diary", "dictate", "dictation", "differ", "differentiate", "difficulty", "diffuse", "dig", "digest", "dignity", "dilemma", "diligent", "dilute", "dim", "dimension", "diminish", "dine", "dinosaur", "dioxide", "dip", "diploma", "diplomatic", "dirt", "dirty", "disable", "disappear", "disaster", "disastrous", "discard", "discern", "discharge", "discipline", "disclose", "discourage", "discourse", "discreet", "discrepancy", "discriminate", "disgrace", "disguise", "disgust", "dislike", "dismay", "dismiss", "disorder", "dispatch", "disperse", "displace", "displacement", "disposal", "dispose", "disposition", "dispute", "disregard", "disrupt", "dissipate", "dissolve", "distant", "distill", "distinct", "distinction", "distinguish", "distort", "distract", "distress", "distribute", "disturb", "disturbance", "ditch", "dive", "diverse", "diversion", "divert", "divide", "dividend", "divine", "divorce", "dizzy", "dock", "doctorate", "doctrine", "documentary", "dome", "dominant", "dominate", "donate", "doom", "doorway", "dorm", "dormitory", "dose", "dove", "downward", "doze", "dozen", "drag", "dragon", "drain", "dramatic", "drastic", "drawback", "drawer", "dread", "drift", "drill", "drip", "drought", "drown", "drum", "drunk", "dubious", "duck", "dull", "dumb", "dump", "duplicate", "durable", "dusk", "dust", "dwarf", "dwell", "dwelling", "dye", "dynamical", "dynasty", "eagle", "ear", "earnest", "earthquake", "ease", "easter", "ebb", "eccentric", "eclipse", "ecology", "economical", "edible", "educate", "egg", "ego", "eighteen", "eject", "elaborate", "elapse", "elastic", "elbow", "elder", "elderly", "elect", "electrician", "electricity", "electron", "elegant", "elephant", "elevate", "elevator", "eliminate", "elite", "eloquent", "elsewhere", "embark", "embarrass", "embassy", "embed", "embody", "embrace", "embryo", "emerge", "emigrate", "eminent", "emit", "emotion", "emperor", "emphasis", "emphasise", "emphasize", "empirical", "enclose", "enclosure", "encounter", "encyclopaedia", "endeavor", "endeavour", "endorse", "endow", "endurance", "endure", "enemy", "energetic", "enforce", "engage", "engagement", "enlighten", "enormous", "enquire", "enquiry", "enrich", "enroll", "entail", "entertain", "enthusiasm", "enthusiastic", "entitle", "entity", "entrance", "entrepreneur", "envelope", "envisage", "envy", "epidemic", "epoch", "equality", "equation", "equator", "equip", "era", "erase", "erect", "erosion", "erroneous", "erupt", "escalate", "escape", "escort", "essay", "essence", "establishment", "esteem", "eternal", "ethic", "ethnic", "evacuate", "evade", "evaluate", "evaporate", "eve", "everyday", "evident", "evoke", "evolve", "exaggerate", "examine", "exceed", "exceedingly", "excel", "exceptional", "excerpt", "excess", "excessive", "excite", "excitement", "exciting", "exclaim", "exclude", "excursion", "excuse", "execute", "exemplify", "exempt", "exert", "exhaust", "exhibit", "exhibition", "exile", "existence", "exotic", "expectation", "expedition", "expel", "expend", "expenditure", "expense", "experiment", "expire", "explanation", "explicit", "explode", "exploit", "explosion", "explosive", "expose", "exquisite", "extend", "exterior", "extinct", "extinguish", "extract", "extraordinary", "extravagant", "eyebrow", "eyesight", "fable", "fabricate", "fabulous", "facilitate", "fade", "faint", "fairy", "faithful", "faithfully", "fake", "fame", "familiar", "famine", "fancy", "fantastic", "fantastical", "fare", "farewell", "farmer", "farther", "fascinate", "fascinated", "fashionable", "fasten", "fatal", "fate", "fatigue", "fatigued", "fault", "faulty", "favor", "favorable", "favourable", "fearful", "feasible", "feast", "feat", "feather", "federation", "feeble", "fell", "fellow", "fellowship", "feminine", "fence", "ferry", "fertile", "fertiliser", "fertilizer", "feudal", "fever", "fiber", "fibre", "fierce", "fifty", "fin", "finger", "finite", "fireman", "fireplace", "fisherman", "fist", "fitting", "fixture", "flame", "flap", "flare", "flatter", "flavor", "flaw", "flee", "fleet", "flesh", "fling", "float", "flock", "flood", "flour", "flourish", "flu", "fluctuate", "fluent", "fluid", "flush", "foam", "fog", "fold", "folk", "fond", "fool", "foolish", "footstep", "forbid", "fore", "forehead", "foreigner", "foremost", "foresee", "forever", "forge", "forgive", "fork", "formation", "formidable", "formulate", "forthcoming", "fortnight", "fortune", "fossil", "foster", "foul", "fountain", "fourteen", "fraction", "fracture", "fragile", "fragment", "fragrant", "franchise", "fraud", "freelance", "freeze", "freight", "frequent", "friction", "fridge", "friendship", "fright", "frighten", "fringe", "frog", "frontier", "frost", "frown", "fruitful", "frustrate", "fry", "fulfil", "fulfill", "fume", "fundamental", "funeral", "fur", "furious", "furnace", "furnish", "furthermore", "fuse", "fuss", "futile", "gage", "galaxy", "gallon", "gallop", "gamble", "gang", "gaol", "gap", "garage", "garbage", "garlic", "garment", "gasolene", "gasoline", "gasp", "gate", "gather", "gauge", "gaze", "generalise", "generalize", "generator", "generous", "genetic", "genetics", "genius", "gentle", "gentleman", "gently", "genuine", "geography", "geology", "geometry", "germ", "gesture", "ghost", "giant", "gigantic", "giggle", "glacier", "glad", "glamor", "glamour", "glance", "glare", "glide", "glimpse", "glitter", "globe", "gloomy", "glorious", "glory", "glove", "glow", "glue", "goat", "god", "goodby", "goodness", "goose", "gorgeous", "gossip", "govern", "gown", "grab", "grace", "graceful", "gracious", "gradual", "grain", "gram", "grammar", "gramme", "grandmother", "grape", "graph", "grasp", "grass", "grateful", "gratitude", "grave", "gravity", "graze", "grease", "greedy", "greenhouse", "greet", "greeting", "grief", "grieve", "grim", "grin", "grind", "grip", "groan", "grocer", "grope", "gross", "guideline", "guild", "guilt", "guilty", "gulf", "gum", "gut", "gym", "gymnasium", "habitat", "hail", "halt", "ham", "hamburger", "hammer", "hamper", "handbook", "handful", "handicap", "handkerchief", "handsome", "handwriting", "handy", "hang", "harassment", "harbor", "harbour", "harden", "hardship", "harm", "harmony", "harness", "harsh", "harvest", "haste", "hasty", "hatch", "hatred", "haul", "hawk", "hay", "hazard", "heading", "headline", "headmaster", "headquarters", "heal", "heap", "heave", "hedge", "heel", "heighten", "heir", "helicopter", "hell", "helmet", "hemisphere", "hen", "hence", "henceforth", "herald", "herb", "herd", "hero", "heroic", "heroin", "heroine", "hers", "herself", "hesitate", "hierarchy", "highjack", "highland", "highlight", "hijack", "hike", "hinder", "hinge", "hint", "historian", "hitherto", "hobby", "hoist", "holder", "hollow", "homogeneous", "honest", "honey", "honor", "honorable", "honourable", "hook", "hopeful", "horizon", "horizontal", "hormone", "horn", "horrible", "horror", "horsepower", "hose", "hospitality", "hostage", "hostess", "hostile", "hound", "housewife", "housework", "hover", "howl", "huddle", "hug", "hum", "humanity", "humble", "humid", "humidity", "humiliate", "humorous", "humour", "hunger", "hunt", "hurl", "hurricane", "hurry", "hut", "hydrogen", "hygiene", "hypocrisy", "hypothesis", "hysterical", "identical", "ideology", "idiom", "idiot", "idle", "ignite", "ignorance", "ignorant", "ignore", "illiterate", "illness", "illuminate", "illusion", "illustrate", "illustration", "imaginary", "imagination", "imaginative", "imagine", "imitate", "imitation", "immense", "immerse", "immigrant", "immune", "impair", "impart", "impatient", "imperative", "imperial", "impetus", "implication", "implicit", "imply", "impose", "impossible", "impress", "impression", "impressive", "impulse", "inaugurate", "incentive", "incidence", "incident", "incidentally", "incline", "inclusive", "incorporate", "increasingly", "incredible", "incur", "independence", "indication", "indicative", "indifferent", "indignant", "indignation", "indispensable", "indoor", "induce", "indulge", "industrialise", "industrialize", "inertia", "inevitable", "infant", "infect", "infectious", "infer", "inference", "inferior", "infinite", "inflation", "influential", "inform", "infrared", "ingenious", "ingredient", "inhabit", "inhabitant", "inhale", "inherent", "inherit", "inhibit", "initiate", "inject", "injure", "inland", "inlet", "inner", "innocent", "innumerable", "inquire", "inquiry", "insect", "insight", "insist", "inspect", "inspiration", "inspire", "instability", "installment", "instalment", "instantaneous", "instinct", "instruct", "instrumental", "insulate", "insult", "insure", "intact", "integral", "integrate", "integrity", "intelligent", "intelligible", "intend", "intense", "intensity", "intensive", "intention", "interact", "intercourse", "interfere", "interference", "interim", "intermediate", "intermittent", "interpret", "interrupt", "intersection", "interval", "intervene", "intimate", "intimidate", "intricate", "intrigue", "intrinsic", "introduce", "intrude", "intuition", "invade", "invalid", "invaluable", "invariable", "invariably", "invasion", "invent", "invention", "inverse", "invert", "invest", "investigate", "invisible", "invitation", "invite", "involve", "inward", "irony", "irrespective", "irrigate", "irritate", "isle", "isolate", "ivory", "jacket", "jail", "jam", "jar", "jargon", "jaw", "jealous", "jeans", "jet", "jewel", "jog", "jolly", "journalist", "joy", "judgement", "judgment", "judicial", "jug", "juice", "junction", "jungle", "junk", "jury", "justify", "juvenile", "keen", "kettle", "kick", "kidnap", "kidney", "kilo", "kilometre", "kin", "kindergarten", "kindness", "kiss", "kite", "knee", "kneel", "knife", "knit", "knob", "knot", "lace", "lad", "ladder", "lag", "lamb", "lame", "lamp", "landlady", "landlord", "lantern", "lap", "lapse", "largely", "lash", "latent", "lateral", "latitude", "latter", "laugh", "laughter", "laundry", "lavatory", "lawn", "lay", "layman", "layoff", "layout", "leaf", "leaflet", "leak", "lean", "leap", "lease", "lecture", "leg", "legacy", "legend", "legitimate", "lemon", "lend", "lest", "lever", "levy", "liable", "liberal", "liberate", "liberty", "librarian", "licence", "lick", "lid", "lie", "lifetime", "lift", "lightning", "likelihood", "likewise", "limb", "limitation", "limp", "linen", "liner", "linger", "linguistic", "lion", "lip", "liquor", "liter", "literacy", "literally", "literary", "litre", "litter", "lively", "liver", "loaf", "lobby", "locality", "locate", "locker", "locomotive", "lofty", "logical", "lonely", "longitude", "loom", "loose", "loosen", "lorry", "lottery", "loudspeaker", "lounge", "lover", "loyal", "loyalty", "lubricate", "luck", "lucky", "luggage", "lumber", "lump", "lunar", "lung", "lure", "lyric", "machinery", "mad", "madame", "magistrate", "magnet", "magnificent", "magnify", "magnitude", "maid", "maiden", "mainland", "majesty", "malignant", "mammal", "maneuver", "manifest", "manipulate", "mankind", "manoeuvre", "manufacture", "manuscript", "marathon", "marble", "margin", "marginal", "marital", "marry", "marvellous", "marvelous", "marxist", "masculine", "mask", "massacre", "masterpiece", "mat", "mate", "mathematical", "maths", "mayor", "meadow", "meantime", "meat", "mechanic", "medal", "medieval", "meditate", "meditation", "melody", "melon", "melt", "memo", "memorandum", "menace", "mend", "mercury", "mercy", "mere", "merely", "merge", "merit", "merry", "mess", "metaphor", "metre", "metric", "metropolis", "metropolitan", "microphone", "microscope", "midst", "migrate", "mild", "militant", "mill", "millimeter", "millimetre", "millionaire", "mineral", "mingle", "miniature", "minimize", "minority", "minus", "miracle", "mischief", "miserable", "misery", "misfortune", "mislead", "missile", "missionary", "mist", "mistake", "mistress", "mixture", "moan", "mob", "mobilise", "mobilize", "mock", "moderate", "modernization", "modest", "moist", "moisture", "mold", "molecule", "momentum", "monarch", "monetary", "monkey", "monopoly", "monotonous", "monster", "monument", "mood", "moral", "morality", "moreover", "mortal", "mosaic", "mosquito", "moss", "motel", "motivate", "motive", "mould", "mourn", "mud", "mug", "multiply", "multitude", "municipal", "murder", "murmur", "muscular", "mushroom", "musician", "mute", "mutter", "mutton", "mutual", "mysterious", "myth", "nail", "naive", "namely", "nap", "napkin", "narrative", "nasty", "nationality", "naughty", "naval", "neat", "necessitate", "necessity", "neck", "necklace", "needle", "neglect", "negligible", "negotiate", "negro", "neighbor", "neighbourhood", "nephew", "nerve", "nervous", "nest", "neutral", "neutron", "nevertheless", "nickel", "nickname", "niece", "nightmare", "nineteen", "nitrogen", "noble", "nod", "noisy", "nominal", "nominate", "nonetheless", "nonsense", "noon", "norm", "normalization", "northeast", "nose", "nostalgic", "notable", "noticeable", "notion", "notorious", "notwithstanding", "noun", "nourish", "novelty", "nowadays", "nowhere", "nucleus", "nuisance", "numb", "numerical", "nurse", "nursery", "nurture", "nut", "nylon", "oar", "oath", "obedience", "obedient", "obesity", "obey", "objection", "obligation", "oblige", "obscure", "observation", "observe", "obsession", "obsolete", "obstacle", "obstruct", "obstruction", "obvious", "occasion", "occasional", "occupation", "occupy", "occurrence", "odd", "odds", "odor", "odour", "offend", "offensive", "offset", "offspring", "omit", "oneself", "onion", "opaque", "operational", "opponent", "oppose", "opposite", "oppress", "opt", "optimistic", "optimum", "orbit", "orchard", "orchestra", "orderly", "ordinary", "ore", "organ", "organise", "organism", "organize", "orient", "oriental", "orientation", "originate", "ornament", "orphan", "orthodox", "ounce", "outbreak", "outcome", "outer", "outfit", "outing", "outline", "outrage", "outset", "outskirts", "outward", "oval", "oven", "overcoat", "overcome", "overflow", "overhaul", "overhead", "overhear", "overlap", "overlook", "overnight", "overpass", "overseas", "overtake", "overthrow", "overtime", "overturn", "overwhelm", "overwhelming", "owe", "owing", "owl", "ox", "oxide", "oxygen", "ozone", "pace", "packet", "pact", "pad", "paddle", "pail", "painful", "painter", "palace", "pale", "pamphlet", "panda", "panic", "panorama", "pant", "pants", "parachute", "parade", "paradigm", "paradise", "paradox", "paralyse", "paralyze", "parasite", "parcel", "pardon", "parliament", "partial", "participant", "particle", "partly", "passenger", "passerby", "passion", "passive", "passport", "paste", "pastime", "pasture", "pat", "pathetic", "patience", "patriotic", "patrol", "patron", "pause", "pave", "pavement", "paw", "pea", "peaceful", "peach", "peanut", "pear", "peasant", "pebble", "peculiar", "pedal", "pedestrian", "peel", "peep", "pen", "penalty", "pencil", "pendulum", "penetrate", "peninsula", "penny", "pension", "pepper", "perceive", "perfection", "perfume", "periodical", "perish", "permeate", "perpetual", "perplex", "persecute", "persevere", "persist", "personality", "persuade", "persuasion", "pessimistic", "pest", "petition", "petrol", "petroleum", "petty", "phenomenon", "philosopher", "phrase", "physicist", "physiological", "physiology", "pickup", "picnic", "pie", "pierce", "pig", "pigeon", "pile", "pilgrim", "pill", "pillar", "pillow", "pinch", "pine", "pint", "pioneer", "pipe", "pirate", "pistol", "piston", "pit", "pitch", "pity", "plague", "plaintiff", "plantation", "plaster", "plateau", "plausible", "playground", "plea", "plead", "pleasant", "pleasure", "pledge", "plentiful", "plenty", "plight", "plough", "plumber", "plunge", "plural", "pneumonia", "poem", "poison", "poisonous", "poke", "polar", "pole", "policeman", "polish", "polite", "politician", "pollute", "pollution", "pond", "ponder", "pope", "porcelain", "porch", "pork", "porter", "portrait", "portray", "pose", "possess", "possession", "possibility", "postage", "postcard", "postman", "postpone", "posture", "pot", "potato", "poultry", "pound", "pour", "powder", "practically", "practise", "practitioner", "praise", "pray", "prayer", "preach", "precaution", "precede", "precedent", "preceding", "precious", "precise", "precision", "preclude", "predecessor", "predict", "predominant", "preface", "prefer", "preferable", "preference", "prejudice", "preliminary", "premise", "preposition", "prescribe", "presently", "preserve", "preside", "prestige", "presumably", "presume", "pretend", "pretext", "prevail", "prevalent", "prey", "prick", "pride", "priest", "primitive", "princess", "principle", "prison", "prisoner", "privilege", "prize", "probability", "probable", "probe", "proceed", "proceeding", "procession", "proclaim", "productive", "productivity", "profession", "proficiency", "profitable", "profound", "progressive", "prohibit", "projector", "prolong", "prominent", "promise", "promising", "prompt", "prone", "pronoun", "pronounce", "pronunciation", "propaganda", "propel", "prophet", "proportion", "propose", "proposition", "prose", "prosecute", "prospect", "prospective", "prosper", "prosperity", "prosperous", "protest", "prototype", "proud", "prove", "provoke", "prudent", "psychiatry", "publicity", "publish", "puff", "punch", "punctual", "punish", "pupil", "puppet", "purify", "purple", "purse", "pursue", "pursuit", "puzzle", "pyramid", "qualification", "qualify", "qualitative", "quantify", "quantitative", "quarrel", "quart", "quarterly", "quartz", "queer", "quench", "quest", "questionnaire", "queue", "quiet", "quilt", "quit", "quiver", "quiz", "quota", "rabbit", "racial", "rack", "racket", "radar", "radiant", "radiate", "radical", "radioactive", "radius", "rag", "rage", "raid", "rail", "railroad", "railway", "rainbow", "rake", "rally", "rap", "rape", "rarely", "rash", "rat", "rational", "razor", "react", "readily", "realise", "realistic", "realm", "reap", "reassure", "rebel", "rebellion", "recall", "recede", "receipt", "reception", "recession", "recipient", "reciprocal", "recite", "reckless", "reckon", "reclaim", "recognise", "recognize", "recollect", "reconcile", "recorder", "recover", "recruit", "rectangle", "rectify", "recur", "recycle", "redeem", "redundant", "reed", "reel", "refine", "reflection", "reflexion", "refrain", "refresh", "refreshment", "refuge", "refugee", "refund", "refusal", "refuse", "refute", "regardless", "regime", "regret", "regulate", "rehearsal", "rehearse", "reign", "rein", "reinforce", "reject", "rejoice", "relate", "relativity", "relax", "relay", "reliance", "relieve", "relish", "reluctant", "rely", "remainder", "remark", "remarkable", "remedy", "remind", "remnant", "renaissance", "render", "renew", "renovate", "repay", "repeat", "repeated", "repeatedly", "repel", "repertoire", "repetition", "reporter", "repression", "reproach", "reproduce", "reptile", "republican", "reputation", "rescue", "resemblance", "resemble", "resent", "reservoir", "resign", "resist", "resistant", "resolute", "resolve", "restless", "restore", "restrain", "restraint", "restrict", "resultant", "resumé", "retain", "retention", "retire", "retort", "retreat", "retrieve", "retrospect", "reveal", "revelation", "revenge", "revise", "revive", "revolt", "revolutionary", "revolve", "reward", "rhythm", "rib", "ribbon", "rid", "riddle", "ridge", "ridiculous", "rifle", "rigid", "rigorous", "rim", "riot", "rip", "ripe", "ritual", "rival", "roar", "roast", "rob", "robe", "robot", "robust", "rocket", "rod", "romantic", "roof", "rope", "rot", "rotary", "rotate", "rotten", "roundabout", "rouse", "routine", "royalty", "rub", "rubbish", "ruby", "rude", "rug", "ruin", "ruler", "rumor", "rumour", "rush", "rust", "ruthless", "sack", "sacred", "sacrifice", "sad", "saddle", "safeguard", "sail", "sake", "salad", "salesman", "salient", "salute", "salvation", "sanction", "sand", "sandwich", "sane", "sarcastic", "satire", "satisfactory", "saturate", "sauce", "saucer", "sausage", "savage", "scandal", "scar", "scarce", "scarcely", "scare", "scarf", "scatter", "scattered", "scenario", "scenery", "scent", "scholar", "scholarship", "scientist", "scissors", "scold", "scorn", "scout", "scramble", "scrap", "scrape", "scratch", "scream", "screw", "scrutiny", "sculpture", "seal", "seam", "seaside", "seemingly", "segment", "segregate", "seize", "seldom", "selfish", "semester", "semiconductor", "senator", "sensation", "sensible", "sentence", "sentiment", "servant", "setback", "settle", "settlement", "sew", "sex", "shabby", "shadow", "shady", "shaft", "shake", "shallow", "sham", "shampoo", "shark", "shatter", "shave", "shear", "shed", "sheep", "sheer", "shelf", "shelter", "shepherd", "shield", "shilling", "shine", "shipment", "shiver", "shock", "shoe", "shoot", "shopkeeper", "shore", "shortage", "shortcoming", "shorthand", "shortly", "shoulder", "shout", "shove", "shrewd", "shrink", "shrug", "shut", "shutter", "shuttle", "shy", "sideways", "siege", "sigh", "sight", "sightseeing", "significance", "signify", "silence", "silicon", "silk", "silly", "simplicity", "simplify", "simulate", "simultaneous", "sincere", "sing", "singular", "sink", "sip", "siren", "situated", "skate", "skeleton", "skeptical", "sketch", "skilled", "skillful", "skim", "skirt", "skull", "skyscraper", "slack", "slam", "slap", "slaughter", "slave", "sleeve", "slender", "slice", "slight", "slim", "slip", "slipper", "slippery", "slit", "slogan", "slope", "slum", "sly", "smash", "smell", "smile", "smog", "smoke", "smuggle", "snack", "snake", "snap", "snatch", "sneak", "sneeze", "sniff", "snobbish", "snowstorm", "soak", "soap", "soar", "sob", "sober", "sociable", "socialism", "sociology", "sock", "soda", "sofa", "soldier", "sole", "solemn", "solidarity", "solitary", "solo", "soluble", "solve", "somehow", "sometime", "somewhat", "sophisticated", "sophomore", "sore", "sorrow", "soup", "sour", "southeast", "southwest", "sovereign", "sow", "spacecraft", "spaceship", "spacious", "spade", "span", "spare", "spark", "sparkle", "spear", "specialise", "speciality", "specialize", "specimen", "spectacle", "spectacular", "spectator", "spectrum", "speculate", "spell", "spelling", "sphere", "spicy", "spider", "spill", "spin", "spine", "spiral", "spit", "spite", "splash", "splendid", "spoil", "spokesman", "sponge", "spontaneous", "spoon", "sportsman", "spouse", "spray", "sprinkle", "sprout", "spur", "squeeze", "squirrel", "stab", "stability", "stack", "stadium", "stagger", "stagnant", "stain", "stair", "staircase", "stairway", "stake", "stale", "stalk", "stall", "stamp", "standpoint", "staple", "stare", "startle", "starve", "statesman", "statical", "stationary", "stationery", "statue", "statute", "steady", "steak", "steal", "steam", "steamer", "steep", "steer", "stem", "stereo", "stereotype", "stern", "steward", "sticky", "stiff", "stimulate", "sting", "stir", "stitch", "stocking", "stomach", "stool", "stoop", "storey", "stove", "straightforward", "strain", "stranger", "strap", "straw", "strawberry", "streamline", "strengthen", "strenuous", "stretch", "strict", "stride", "strife", "striking", "stripe", "strive", "stroke", "stroll", "struggle", "stubborn", "stumble", "stun", "stupid", "sturdy", "subjective", "submarine", "submerge", "subordinate", "subsequent", "subsidy", "substance", "substantial", "substitute", "subtle", "subtract", "suburb", "subway", "succeed", "succession", "successive", "successor", "suck", "sudden", "sue", "suffer", "suffice", "suggestion", "suicide", "sulfur", "sulphur", "summarise", "summarize", "summit", "summon", "sunrise", "sunset", "sunshine", "superb", "superficial", "superfluous", "superiority", "supermarket", "supersonic", "superstition", "supervise", "supper", "supplement", "suppose", "suppress", "surge", "surgeon", "surpass", "surplus", "surprise", "surrender", "surround", "surroundings", "survival", "survive", "susceptible", "suspect", "suspend", "suspicion", "suspicious", "sustain", "swallow", "swamp", "swan", "swarm", "sway", "swear", "sweat", "sweater", "sweep", "swell", "swift", "swim", "swing", "sword", "symmetry", "sympathetic", "sympathise", "sympathize", "sympathy", "symphony", "symposium", "symptom", "syndrome", "synthesis", "synthetic", "systematic", "tablet", "taboo", "tackle", "tactic", "tactics", "tailor", "tale", "talent", "tall", "tame", "tan", "tangle", "tanker", "tap", "tar", "tariff", "taste", "taxi", "tease", "technician", "tedious", "teenager", "telegram", "telegraph", "telescope", "temper", "temperament", "temple", "tempo", "tempt", "temptation", "tenant", "tend", "tendency", "tender", "tense", "tension", "tent", "tentative", "terminate", "terrific", "terrify", "terror", "testify", "testimony", "textbook", "textile", "texture", "thanksgiving", "theft", "theoretical", "thereafter", "thereby", "thereof", "thermal", "thermometer", "thesis", "thief", "thigh", "thirst", "thirsty", "thirteen", "thirty", "thorn", "thorough", "thoughtful", "thousand", "threaten", "threshold", "thrift", "thrill", "thrive", "throat", "throne", "throw", "thrust", "thumb", "thunder", "tick", "tide", "tidy", "tie", "tiger", "tile", "till", "tilt", "timber", "timely", "timid", "tin", "tiny", "tire", "tired", "tiresome", "tissue", "toast", "tobacco", "toe", "toil", "token", "tolerance", "tolerant", "tolerate", "tomato", "tomb", "ton", "tone", "tongue", "torch", "torment", "torrent", "torture", "toss", "tough", "tourist", "tow", "towel", "toxic", "trace", "tractor", "tradition", "tragedy", "tragic", "trait", "traitor", "tram", "tramp", "transcend", "transform", "transient", "transistor", "translate", "transmit", "transparent", "transplant", "trap", "trash", "tray", "treason", "treasure", "treaty", "tremble", "tremendous", "trench", "trend", "triangle", "tribe", "tribute", "trick", "trifle", "trigger", "trim", "triple", "triumph", "trivial", "trolley", "trolly", "troop", "tropic", "tropical", "troublesome", "trousers", "trumpet", "trunk", "tub", "tube", "tuck", "tug", "tuition", "tumble", "tumor", "tumour", "tune", "tunnel", "turbine", "turbulent", "turmoil", "turnover", "tutor", "twinkle", "twist", "typewriter", "typhoon", "typist", "ugly", "ultraviolet", "umbrella", "unanimous", "uncover", "underestimate", "undergo", "undergraduate", "underground", "underlie", "underline", "underlying", "undermine", "underneath", "undertake", "undesirable", "undo", "undoubtedly", "uneasy", "unemployment", "unexpected", "unfold", "unfortunately", "uniform", "unify", "unite", "unity", "unlike", "unlikely", "unload", "unusual", "uphold", "upright", "uproar", "upset", "upstairs", "upward", "urge", "urgent", "usual", "utilise", "utilize", "utmost", "utter", "vacant", "vaccine", "vacuum", "vague", "vain", "valuable", "valve", "vanish", "vanity", "vapor", "vapour", "variation", "vase", "vast", "vegetable", "vegetarian", "vegetation", "veil", "vein", "velocity", "velvet", "ventilate", "venture", "verb", "verbal", "verdict", "verge", "verify", "versatile", "verse", "versus", "vertical", "vessel", "vest", "veteran", "veto", "vibrate", "vicinity", "vicious", "victim", "victory", "viewpoint", "vigorous", "vinegar", "violate", "violent", "violet", "violin", "virtue", "visible", "vital", "vitamin", "vivid", "vocabulary", "vocal", "vocation", "volcano", "volleyball", "volt", "voltage", "voluntary", "vowel", "voyage", "vulgar", "vulnerable", "wage", "waggon", "wagon", "waist", "waitress", "wake", "waken", "wallet", "wander", "ward", "wardrobe", "warehouse", "warfare", "warmth", "warn", "warrant", "wash", "waterfall", "waterproof", "watt", "wax", "weak", "wealthy", "weary", "weave", "wedge", "weed", "weekday", "weep", "weigh", "weird", "weld", "whale", "whatsoever", "wheat", "whereas", "whichever", "whip", "whirl", "whiskey", "whisky", "whisper", "whistle", "wholesome", "wholly", "wicked", "widespread", "widow", "wink", "wipe", "wisdom", "wise", "wit", "witch", "withdraw", "withhold", "withstand", "witness", "wolf", "wooden", "wool", "worm", "worse", "worship", "worst", "worthwhile", "worthy", "wound", "wrap", "wreath", "wreck", "wrench", "wretched", "wrinkle", "wrist", "yard", "yawn", "yearly", "yell", "yield", "youngster", "zeal", "zebra", "zigzag", "zinc", "zoo"]};
const APP_VERSION = "2.0.0-beta.10-pwa.1";
const PROTOCOL_VERSION = "1.5.1";
const CHANGE_ID = "PLO-CHG-20261220-01";
// v1.5.1 applies to research days created on/after this date.
const V151_START_DATE = "2026-12-20";
const PROTOCOL_VERSION_V15 = "1.5";
const CHANGE_ID_V15 = "PLO-CHG-20261208-01";
// v1.5 applies to research days created on/after this date; earlier days keep their protocol.
const V15_START_DATE = "2026-12-08";
const PROTOCOL_VERSION_V14 = "1.4";
const CHANGE_ID_V14 = "PLO-CHG-20261201-01";
const V14_START_DATE = "2026-12-01";
const PROTOCOL_VERSION_V13 = "1.3";
const CHANGE_ID_V13 = "PLO-CHG-20261130-01";
const V13_START_DATE = "2026-11-23";
const PROTOCOL_VERSION_V12 = "1.2";
const CHANGE_ID_V12 = "PLO-CHG-20261108-01";
// v1.2 applies to research days anchored on/after this date; earlier days keep v1.1.2.
const V12_START_DATE = "2026-11-08";
const PROTOCOL_VERSION_V112 = "1.1.2";
const CHANGE_ID_V112 = "PLO-CHG-20260919-02";
const RESEARCH_SUBJECTS = ["科研·文献阅读","科研·方法学习","科研·研究设计","科研·数据分析","科研·研究写作","科研·工具开发"];
const ORIGINAL_SUBJECTS = ["专业课","英语","政治","其他"];
const PREVIOUS_CHANGE_LOG_TEXT = `PLO 小幅改版记录｜PLO-CHG-20260919-01
发布说明日期：2026-09-19；APP 2.0.0-beta.3 → 2.0.0-beta.4；每日协议 1.1 → 1.1.1；认知任务仍为 2.0.0。
生效点：以实际首次使用协议 1.1.1 的研究日为准，不把发布说明日期当作已发生的切换日期。

1. 学习事件保留专业课、英语、政治、其他四个原值，追加科研·文献阅读、科研·方法学习、科研·研究设计、科研·数据分析、科研·研究写作、科研·工具开发。项目名称写原有可选备注；每段只选主要活动，中断>5分钟或切换类别另起一段，不重复计时。
依据：当前活动已从初试备考拓展到科研；沿用原来的事件起止时间和派生公式，避免大改结构。
构念边界：新协议的总时长表示学习与科研投入，不等于有效学习或科研产出。M3/M7 的活动范围随之扩展，测量时点、分值和原字段名保留。科研不自动属于时间流失；原“科研”归因选项仍保留。

2. 手机规则仍为“学习时手机放另一房间或飞行模式”，0未执行／1部分／2完全不变。新协议中无学习或科研事件时记 NA_s（原因 no_study_or_research）；有活动时可以记 NA_u（记不清）。任务需要使用手机也按原规则如实记录，不能把该分值解读为一般自律水平；背景可写在原有事件备注。
依据：规则执行程度与是否存在适用场景是不同信息。旧日数据不回改；新旧手机达成率比较须限定有适用活动且答案有效的日期。

3. “睡眠底线达成”显示改为“主睡眠参考线（原睡眠底线）”。阈值仍沿用6小时，0/1编码和仅按主睡眠判断的公式不变；同时提示补觉单独记录。该阈值是原个人管理规则，不表示健康充分睡眠的标准。新记录保存实际使用的规则文本和阈值快照。
依据：保留历史派生指标，减少达标表述的过度解释。

4. 执行意向保留0未制定／1制定未执行／2大部分或完全执行，新增 NA_s=已制定但触发条件未发生（原因 condition_not_triggered），NA_u=记不清。实例改为科研场景。NA_s/NA_u不作为0或1参与均值或达成率。
依据：有明确“如果…就…”计划，但条件未发生，与有执行机会却未执行不同。旧版1可能混合这两种情况，不能直接比较跨版执行率。

5. M7“主动调整”改为更清楚的提问，仍保留是/否和原有分支；M8额外行动沿用≤20字自由文本及“无”，新增一键填“无”。例子改为关闭通知、缩小任务、调整休息等具体管理动作，避免把背单词数量直接当成管理行为。
依据：保留调整尝试与后续重新投入的区别，降低填写负担；开放文本例子变化可能影响报告内容，分析时按版本识别。

连续性：历史记录保留其原协议版本、原答案和原类别；查看、复制、导入导出不会批量升级旧记录。编辑旧记录默认继续使用旧分支；如需从已开始的本日记录启用新版，可点击“本日启用科研选项”，先保留原记录快照，再生成新协议草稿，原正式记录在再次正式保存前不变。新增类别仅在新协议记录中启用；原正式记录的后续修改仍留修订快照。JSON保留全量原值，CSV保留旧列并追加协议、变更编号和科研分项，数据包内附本说明。
分析提示：总投入、M3/M7活动范围、手机适用分支、执行意向新增分支均需按protocol_version识别；不能因程序版本仅小幅变化就假定所有变量可直接合并。原四类小计只表示类别相同，不能保证旧“其他”与新分类内容等价。
本次未引入新的心理量表或干预，没有改变睡眠手动记录、情绪评分、驾驶记录、认知任务或研究阶段；理论依据来自原v1.1操作定义与本次范围澄清，未声称测量效度已验证。`;
const V13_CHANGE_LOG_TEXT = `PLO 协议 v1.3｜PLO-CHG-20261130-01（第二阶段正式记录）
APP 2.0.0-beta.7-pwa.3；每日协议 1.2 → 1.3；认知任务仍为 2.0.0；数据结构仍为 2。
生效点：锚定日期在 2026-11-23 及以后的研究日新建时采用 v1.3；更早的研究日保留原协议，不批量升级。
依据：③试运行（11-08—11-19）复盘与本人 11-23 决定（D21—D29）。
1. 活动分类改为四类：个人研究、投资、探索世界、其他；旧项目停用不删，旧记录保留原名称。
2. 起床卡：新研究日开始后 4 小时内、起床项未填时，打开即只显示 M2（睡眠＋起床项）。
3. 晨间预测拖延程度只能在主睡眠结束后 3 小时内填（主睡眠未填时以开始研究日后 4 小时为限），过时记 NA_u；自动记录填写时间。分析只用时段内的预测；前 4 周时段内填写率低于一半，阶段末再议去留。
4. 工作时段移到 M1：夜班、白班必须至少有一段“上班”；提到备班时提示添加备班时段；结束早于开始时自动把结束日期改为次日。协议文本里工作时段紧接 M1。
5. 工作状态选“休息”时，驾驶总时长、最长连续驾驶预填 0，工作负荷预填 NA_s；可改，并标记“自动预填”。（沿用 10-19 决定：不强制写 0。）
6. 本阶段暂停：M3 学习前状态、认知测量（做了仍照常记录）、M8 手机规则、M8 执行意向。旧数据保留，框架不删。
7. M8 只保留“主动自我管理行为”，新记录预填“无”；界定：自己决定、为了调整自己、当天真的做了；想法不算。
8. “全天未学习原因＝无机会”且无事件时，拖延程度自动为 NA_s；“有机会未启动”时拖延程度须为 1—5。
9. 新研究日的阶段标签自动为“第二阶段 正式记录”。
10. 每日页顶部常驻主问题和“本周我在猜”（周复盘时写一句；存在本机设置，随完整JSON备份导出；不进每日协议文本）。
1.3 首日修订（APP 2.0.0-beta.7-pwa.3；2026-11-23 第一条记录之前完成，协议号仍为 1.3；beta.7-pwa.2 存为历史版本；依据：第一次周复盘 D31—D36）：
11. M4 新增任务三项，在起床卡上填：今天最想推进的一件事（≤10字，限自己打算做的事，上班不算；没有写“无”，下两项自动 NA_s）；想做程度 1—5（今天这件事，你有多想做？）；把握 1—5（今天在这件事上，你觉得能做出多少进展？）。构念：时间动机理论的价值与期望（Steel 2007；Steel & König 2006），题目改编自期望—价值理论（Eccles & Wigfield 1995）。
12. 任务三项自动记首次填写时间；晚于主睡眠结束后 3 小时（主睡眠未填时以开始研究日后 4 小时为限）标“补填”，不锁定，分析时与起床时填写的分开。
13. M4 新增截止，晚上填：今天空闲的时候，后面有没有卡着时间的事？无／软截止（只有自己定的时间）／硬截止（别人定的、到点必须走的安排：上班、备班、约了人、要出门、接送家人）；软硬都有选硬截止；一天几段空闲按最长那段；全天没有空闲选 NA_s。选软、硬截止时须填截止时间（记不清选 NA_u）。构念：时间动机理论的离截止时间。
14. 拖延程度附本人锚点（1 分＝11-16，3 分＝11-20，5 分＝11-19）；想做程度、把握附文字锚点，阶段末从记录中挑真实日子替换，阶段内不改。
15. 每天仍只有两个填写时刻：起床卡、晚上。M7 学习计划项不改。
其余 M1—M8 题目、分值、v1.2 新增项不变。`;
const V12_CHANGE_LOG_TEXT = `PLO 协议 v1.2｜PLO-CHG-20261108-01（第二阶段启动·试运行）
APP 2.0.0-beta.6-pwa.1；每日协议 1.1.2 → 1.2；认知任务仍为 2.0.0；数据结构仍为 2。
生效点：锚定日期在 2026-11-08 及以后的研究日新建时采用 v1.2；更早的研究日保留 v1.1.2，不批量升级。
框架不变：M1—M8 与认知测量全部保留，原有题目的措辞、分值、分支和计分不改；只在原模块里新增 7 项。
1. M2 起床心情 1—5（情绪效价）、起床精力 1—5（主观活力，同 M3 构念，固定在主睡眠醒来后 30 分钟内）；忘了记 NA_u，不补猜。
2. M7 晨间预测拖延程度 1—5（元认知前瞻判断；起床时填，锚点同 M4 拖延程度）；预计今天没有打算做的事记 NA_s。预测偏差＝实际－预测，整理时派生。已知局限：预测可能改变当天行为（提问—行为效应）。
3. M4 拖延程度 1—5（拖延，Steel 2007）：对今天自己打算做的事，主动拖着不开始或中途放下去做别的程度；没有打算做的事记 NA_s；外部打断、累得做不动、效率低不算。
4. M5 今天心里挂着的事（当前关切，Klinger 1975）：睡前还没放下、悬而未决的事，≤20 字，可写“无”；与“主要原因”可以相同。
5. M5 睡前心情 1—5、睡前精力 1—5：同起床两项，时点为下一次主睡眠入睡前；次日补填记 NA_u。
研究日规则不变：主睡眠醒来开启研究日；夜班前预睡（即使≥3小时）、被叫班打断且不足3小时的睡眠醒来不算起床。
依据：《PLO记录器 ③试运行版 修改方案》定稿（2026-11-02，本人同意），九原则逐项审核记录见该文件。`;
const CHANGE_LOG_TEXT = `PLO 自定义项目更新｜${CHANGE_ID_V112}
APP 2.0.0-beta.5；每日协议 1.1.2。实际生效点为首次采用本协议的研究日。
学习记录新增“管理项目”：可新增、改名、停用和重新启用选项，支持投资研究、PLO及其他个人项目。原有十个选项作为初始列表保留，今后由记录者管理，无需修改APP。
每个项目保存固定编号和名称版本；新记录保存选择时的名称。改名、停用不会批量修改已有事件，历史名称不会被推测成新名称；旧事件没有项目编号的保持为空。配置变化带时间日志，随完整JSON备份，CSV增加项目编号、项目表与项目变更表。
本协议的总投入涵盖学习和自行定义的项目，计划时间、可用时间和M3/M7活动范围一致扩展；同一时段只计一次，时长不等于产出或投资收益。原字段名保留以便兼容；按项目分析，不能再把总投入统称科研时长，也不能忽略范围变化直接与备考期合并比较。
旧协议保留原口径。若当天已有旧版草稿，可点击“本日启用自定义项目”，先留原记录快照，再生成新协议草稿。
末尾题目沿用1.1.1规则，认知任务、睡眠记录及计分未改。手机规则无活动的原因在1.1.2记为no_study_or_project，旧版仍保留no_study_or_research。
本次依据是用户活动范围已不限科研，需要自主维护分类；不声称新增测量效度，也不自动改变研究阶段。`;
const usesPatchProtocol = r => ["1.1.1","1.1.2","1.2","1.3","1.4","1.5","1.5.1"].includes(r?.protocolVersion);
const usesProjectProtocol = r => ["1.1.2","1.2","1.3","1.4","1.5","1.5.1"].includes(r?.protocolVersion);
const usesV12 = r => ["1.2","1.3","1.4","1.5","1.5.1"].includes(r?.protocolVersion);
const usesV13 = r => ["1.3","1.4","1.5","1.5.1"].includes(r?.protocolVersion);
const usesV14 = r => ["1.4","1.5","1.5.1"].includes(r?.protocolVersion);
const protocolForDate = date => (date && date >= V151_START_DATE) ? {version:PROTOCOL_VERSION, changeId:CHANGE_ID} : (date && date >= V15_START_DATE) ? {version:PROTOCOL_VERSION_V15, changeId:CHANGE_ID_V15} : (date && date >= V14_START_DATE) ? {version:PROTOCOL_VERSION_V14, changeId:CHANGE_ID_V14} : (date && date >= V13_START_DATE) ? {version:PROTOCOL_VERSION_V13, changeId:CHANGE_ID_V13} : (date && date >= V12_START_DATE) ? {version:PROTOCOL_VERSION_V12, changeId:CHANGE_ID_V12} : {version:PROTOCOL_VERSION_V112, changeId:CHANGE_ID_V112};
const V12_FIELDS = [["m2","wakeMood"],["m2","wakeEnergy"],["m7","predictedProcrastination"],["m4","procrastination"],["m5","currentConcern"],["m5","bedMood"],["m5","bedEnergy"]];
const COG_TASK_VERSION = "2.0.0";
const SCHEMA_VERSION = 2;
const DB_NAME = "PLOResearchRecorder";
const DB_VERSION = 1;
const STORES = ["daily","drafts","revisions","cogSessions","cogDrafts","weekly","milestones","settings"];
const MOODS = ["active","alert","focus","determined","inspired","upset","hostile","ashamed","nervous","afraid"];
const MOOD_CN = {active:"活跃",alert:"警觉",focus:"专注",determined:"坚定",inspired:"受鼓舞",upset:"心烦",hostile:"敌意",ashamed:"羞愧",nervous:"紧张",afraid:"害怕"};
const DEFAULT_SETTINGS = {
  key:"main",day1Date:null,phase:"Phase 0 试运行",employmentPhase:"在职",
  timezone:"Asia/Shanghai",showAnchors:true,showCogResults:false,lastBackupAt:null,lastResearchDate:null,
  phoneRule:"学习时手机放另一房间或飞行模式",sleepFloorHours:6
};

// One same-origin unconfirmed-input recovery copy. IndexedDB remains canonical.
const INPUT_RECOVERY_KEY="PLOResearchRecorder.unconfirmedInput.v1";
let inputRecoveryAvailable=true;
function readInputRecovery(){
  try{
    const raw=localStorage.getItem(INPUT_RECOVERY_KEY);if(!raw)return null;
    const x=JSON.parse(raw),r=x?.record;
    if(x.version!==1||typeof x.token!=="string"||!Number.isFinite(Date.parse(x.writtenAt))||!v15ValidKey(r?.date))return null;
    if(!["m1","m2","m3","m4","m5","m6","m7","m8","context"].every(k=>backupObject(r[k])))return null;
    return x;
  }catch(error){inputRecoveryAvailable=false;storageWarning("即时恢复副本不可用；请保持页面，等草稿明确保存后再离开。可用下方文字保全按钮。");return null;}
}
function inputRecoveryToken(date){const x=readInputRecovery();return x?.record.date===date?x.token:null;}
function acknowledgeInputRecovery(date,token){
  if(!token)return;
  try{const x=readInputRecovery();if(x?.record.date===date&&x.token===token)localStorage.removeItem(INPUT_RECOVERY_KEY);}
  catch(error){console.error(error);}
}
function writeInputRecovery(record){
  try{
    const prior=readInputRecovery(),writtenAt=nowIso();
    if(prior&&prior.writtenAt>writtenAt)throw new Error("较新的输入恢复副本尚未处理");
    const copy={version:1,token:uid("input"),writtenAt,appVersion:APP_VERSION,record:deepClone(record)};
    localStorage.setItem(INPUT_RECOVERY_KEY,JSON.stringify(copy));inputRecoveryAvailable=true;
  }catch(error){
    inputRecoveryAvailable=false;
    storageWarning("即时恢复副本尚未写入（可能空间不足或被禁用）；当前输入不能算已保存。请保持页面，等待草稿保存，或显示文字另存。");
  }
}
function recoverableInput(date,stored=null){
  const copy=readInputRecovery();if(!copy||copy.record.date!==date)return null;
  const storedAt=stored?.updatedAt||stored?.submittedAt||"";
  const same=stored&&["day","dayNumbering","m1","m2","m3","m4","m5","m6","m7","m8","capture","extensions"].every(k=>sameBackupValue(stored[k],copy.record[k]));
  if(same||(storedAt&&storedAt>copy.writtenAt)){
    // A committed equal/newer version supersedes this copy; never revive it.
    acknowledgeInputRecovery(date,copy.token);return null;
  }
  return copy;
}
function initialRecoveryDate(days,drafts){
  const copy=readInputRecovery();if(!copy)return null;
  const date=copy.record.date,stored=drafts.find(x=>x.date===date)||days.find(x=>x.date===date);
  return recoverableInput(date,stored)?date:null;
}
async function commitRecoveredInput(copy){
  const date=copy.record.date,generation=dailyEditGeneration;
  try{
    const record=await atomicStores(["drafts","revisions"],(tx,done,fail)=>{
      readInTransaction(tx,[["oldDraft","drafts",date]],({oldDraft})=>{
        if(dailyEditGeneration!==generation)throw new Error("本页已有更新输入，恢复合并已停止");
        const recovered=deepClone(copy.record),at=nowIso();
        if(recovered.audit?.inputRecoveries!==undefined&&!Array.isArray(recovered.audit.inputRecoveries))throw new Error("恢复来源日志格式异常，未覆盖原草稿");
        let archivedDraftId=null;
        if(oldDraft&&!sameBackupValue(oldDraft,copy.record)){
          archivedDraftId=uid("rev");
          tx.objectStore("revisions").add({id:archivedDraftId,date,revision:oldDraft.revision||0,archivedAt:at,
            reason:"输入恢复：恢复前保留已存草稿完整版本",snapshot:deepClone(oldDraft)});
        }
        recovered.audit={...(recovered.audit||{}),inputRecoveries:[...(recovered.audit?.inputRecoveries||[]),
          {source:"unconfirmed_input_copy",writtenAt:copy.writtenAt,recoveredAt:at,archivedDraftId}]};
        recovered.status="draft";recovered.updatedAt=at;recovered.appVersion=APP_VERSION;
        tx.objectStore("drafts").put(recovered);done(recovered);
      },fail);
    });
    // The snapshot and replacement have both committed before acknowledging.
    acknowledgeInputRecovery(date,copy.token);
    if(dailyEditGeneration!==generation){
      const error=new Error("已保全并恢复较早输入；本页更新输入仍保留，未用旧版本重填表单");error.name="InputRecoveryChanged";throw error;
    }
    return record;
  }catch(error){
    if(error.name!=="InputRecoveryChanged")error.name="InputRecoveryCommitError";
    throw error;
  }
}

let db;
let settings = {...DEFAULT_SETTINGS};
let currentDate = null;
let currentRecord = null;
let isPopulating = false;
let dirty = false;
let draftTimer = null;
let toastTimer = null;
let cogRun = null;
let cogFixTimer = null;

const $ = id => document.getElementById(id);
const form = $("dailyForm");

function nowIso(){ return new Date().toISOString(); }
function uid(prefix="id"){
  const rnd = crypto.getRandomValues(new Uint32Array(2));
  return `${prefix}_${Date.now().toString(36)}_${rnd[0].toString(36)}${rnd[1].toString(36)}`;
}
function esc(v){ return String(v ?? "").replace(/[&<>'"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c])); }
function num(v){ return v===null||v===undefined||v==="" ? null : Number(v); }
function present(v){ return !(v===null||v===undefined||v===""); }
function asDisplay(v){ return present(v) ? String(v) : "（缺失）"; }
function pad2(n){ return String(n).padStart(2,"0"); }
function formatLocalTime(iso){
  if(!iso) return "";
  const d = new Date(iso);
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}
function formatDateTime(iso){
  if(!iso) return "";
  const d=new Date(iso); return `${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}
function addDays(date, days){
  const [y,m,d]=date.split("-").map(Number); const x=new Date(Date.UTC(y,m-1,d+Number(days||0)));
  return `${x.getUTCFullYear()}-${pad2(x.getUTCMonth()+1)}-${pad2(x.getUTCDate())}`;
}
function dayDiff(a,b){
  const pa=a.split("-").map(Number),pb=b.split("-").map(Number);
  return Math.round((Date.UTC(pa[0],pa[1]-1,pa[2])-Date.UTC(pb[0],pb[1]-1,pb[2]))/86400000);
}
function todayInZone(){
  if(settings.timezone==="local"){
    const d=new Date(); return `${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`;
  }
  const parts=new Intl.DateTimeFormat("en",{timeZone:settings.timezone,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
  const p=Object.fromEntries(parts.map(x=>[x.type,x.value])); return `${p.year}-${p.month}-${p.day}`;
}
function normalizeClockTime(value){
  if(value===null||value===undefined) return null;
  const raw=String(value).trim().replace(/[：.。]/g,":"); if(!raw) return null;
  let h,m; const colon=raw.match(/^(\d{1,2}):(\d{1,2})$/);
  if(colon){ h=Number(colon[1]);m=Number(colon[2]); }
  else if(/^\d{3,4}$/.test(raw)){ h=Number(raw.slice(0,-2));m=Number(raw.slice(-2)); }
  else return null;
  if(!Number.isInteger(h)||!Number.isInteger(m)||h<0||h>23||m<0||m>59) return null;
  return `${pad2(h)}:${pad2(m)}`;
}
function timeToMinute(t){ const normalized=normalizeClockTime(t); if(!normalized)return null; const [h,m]=normalized.split(":").map(Number); return h*60+m; }
function bindTimeInput(el){
  if(!el||el.dataset.manualTimeBound)return; el.dataset.manualTimeBound="1";
  el.addEventListener("input",()=>{const cleaned=el.value.replace(/[^\d:：.。]/g,"").slice(0,5);if(cleaned!==el.value)el.value=cleaned;el.classList.remove("time-invalid");});
  el.addEventListener("blur",()=>{if(!el.value.trim()){el.classList.remove("time-invalid");return;}const normalized=normalizeClockTime(el.value);if(!normalized){el.classList.add("time-invalid");return;}const changed=el.value!==normalized;el.value=normalized;el.classList.remove("time-invalid");if(changed)el.dispatchEvent(new Event("input",{bubbles:true}));});
}
function bindTimeInputs(root=document){root.querySelectorAll(".time-input").forEach(bindTimeInput);}
function normalizeTimeInputs(root=form){
  let valid=true;root.querySelectorAll(".time-input").forEach(el=>{if(!el.value.trim()){el.classList.remove("time-invalid");return;}const normalized=normalizeClockTime(el.value);if(normalized){el.value=normalized;el.classList.remove("time-invalid");}else{el.classList.add("time-invalid");valid=false;}});return valid;
}
function segmentMinutes(seg){
  const s=timeToMinute(seg.start),e=timeToMinute(seg.end); if(s===null||e===null) return null;
  const offset=Number(seg.dayOffset||0); let endOffset=offset+(e<=s?1:0);
  return endOffset*1440+e-(offset*1440+s);
}
function formatMinutes(m){
  if(m===null||m===undefined||!Number.isFinite(m)) return "—";
  const h=Math.floor(m/60),min=Math.round(m%60); return h ? `${h}h${min?pad2(min)+"m":""}` : `${min}m`;
}
function pathGet(obj,path){ return path.split(".").reduce((o,k)=>o?.[k],obj); }
function pathSet(obj,path,val){ const ks=path.split("."); let o=obj; ks.slice(0,-1).forEach(k=>{ if(!o[k]||typeof o[k]!=="object") o[k]={}; o=o[k]; }); o[ks.at(-1)]=val; }
function deepClone(v){ return JSON.parse(JSON.stringify(v)); }
function csvCell(v){
  if(v===null||v===undefined) return ""; const s=typeof v==="object"?JSON.stringify(v):String(v);
  return /[",\n\r]/.test(s)?`"${s.replace(/"/g,'""')}"`:s;
}
function rowsToCsv(headers,rows){ return "\ufeff"+[headers.map(csvCell).join(","),...rows.map(r=>headers.map(h=>csvCell(r[h])).join(","))].join("\r\n"); }

function openDatabase(){
  return new Promise((resolve,reject)=>{
    let settled=false;
    const req=indexedDB.open(DB_NAME,DB_VERSION);
    const timer=setTimeout(()=>{if(!settled){settled=true;reject(new Error("本机数据库尚未打开；请保留当前页面，不要清理网站数据。"));}},12000);
    req.onupgradeneeded=()=>{
      const d=req.result;
      for(const name of STORES){
        if(d.objectStoreNames.contains(name))continue;
        const key=({daily:"date",drafts:"date",weekly:"weekEnd",settings:"key"})[name]||"id";
        const s=d.createObjectStore(name,{keyPath:key});
        if(name==="revisions")s.createIndex("date","date",{unique:false});
        if(name==="cogSessions")s.createIndex("date","researchDate",{unique:false});
      }
    };
    req.onsuccess=()=>{
      clearTimeout(timer);if(settled){req.result.close();return;}settled=true;
      req.result.onversionchange=()=>{req.result.close();storageWarning("本机数据库版本已变化，请先保留输入和备份，再关闭其他PLO窗口后重开。");};
      resolve(req.result);
    };
    req.onerror=()=>{clearTimeout(timer);if(!settled){settled=true;reject(req.error);}};
    req.onblocked=()=>storageWarning("另一个PLO窗口仍在使用资料，请先保留两边输入；不要清理数据。");
  });
}

function dbAction(store,mode,action){
  return new Promise((resolve,reject)=>{
    const tx=db.transaction(store,mode),s=tx.objectStore(store),req=action(s);
    let result;
    req.onsuccess=()=>{result=req.result;};
    req.onerror=()=>reject(req.error);
    tx.oncomplete=()=>resolve(result);
    tx.onabort=()=>reject(tx.error||new Error("本地保存事务已取消"));
    tx.onerror=()=>reject(tx.error||req.error);
  });
}
const dbGet=(s,k)=>dbAction(s,"readonly",x=>x.get(k));
const dbPut=(s,v)=>dbAction(s,"readwrite",x=>x.put(v));
const dbDelete=(s,k)=>dbAction(s,"readwrite",x=>x.delete(k));
const dbAll=s=>dbAction(s,"readonly",x=>x.getAll());
const dbClear=s=>dbAction(s,"readwrite",x=>x.clear());

function researchDayNumber(date,record=null){
  const existing=Number(record?.day);
  return Number.isInteger(existing)&&existing>0?existing:dayNumberSuggestion(date);
}

// PLO day-number UI repair 2026-10-19
// User-confirmed history supplies a suggestion for NEW records only. Existing
// positive day numbers and DEFAULT_SETTINGS.day1Date are deliberately preserved.
function calendarDayNumber(date){
  if(!backupDate(settings.day1Date)||!backupDate(v15Cal(date)))return null;
  const value=dayDiff(v15Cal(date),settings.day1Date)+1;
  return Number.isSafeInteger(value)&&value>0?value:null;
}
// PLO date resume candidate 2026-10-19
let confirmedResearchDays=[];
let researchDayEntryBusy=false;
function validConfirmedResearchDay(record){
  return !!record&&v15ValidKey(record.date)&&Number.isSafeInteger(Number(record.day))&&Number(record.day)>0&&record.dayNumbering?.source==="user_confirmed";
}
function rememberConfirmedResearchDay(record){
  if(!validConfirmedResearchDay(record))return;
  const next={date:record.date,day:Number(record.day)};
  confirmedResearchDays=confirmedResearchDays.filter(row=>row.date!==next.date);
  confirmedResearchDays.push(next);
  confirmedResearchDays.sort((a,b)=>b.date.localeCompare(a.date));
}
async function refreshConfirmedResearchDays(){
  const [days,drafts]=await Promise.all([dbAll("daily"),dbAll("drafts")]);
  // The original confirmed records are the durable source. Confirmed drafts
  // override confirmed finals for the same date, matching the load precedence.
  const rows=new Map();
  for(const record of [...days,...drafts])if(validConfirmedResearchDay(record))rows.set(record.date,{date:record.date,day:Number(record.day)});
  confirmedResearchDays=[...rows.values()].sort((a,b)=>b.date.localeCompare(a.date));
  return {days,drafts};
}
function dayNumberReference(date){
  if(!v15ValidKey(date))return null;
  const latest=confirmedResearchDays[0];
  // A new historical row before the latest confirmed day has no safe automatic
  // inference. Existing rows bypass this function through researchDayNumber.
  if(latest)return date<latest.date?null:latest;
  return null;
}
function dayNumberSuggestion(date){
  const reference=dayNumberReference(date);
  if(!reference)return null;
  return reference.day+(date===reference.date?0:1);
}
function newDayNumbering(date){
  const reference=dayNumberReference(date);
  return {source:"historical_anchor_suggestion",suggestionStatus:reference?"pending_confirmation":"unresolved_history",
    calendarDayAtCreation:calendarDayNumber(date),day1DateAtCreation:settings.day1Date,
    ...(reference?{historicalAnchorDate:reference.date,historicalAnchorDay:reference.day,
      suggestionRule:date===reference.date?"same_confirmed_date":"next_research_cycle_no_gap_fill"}: {})};
}
function dayNumberReferenceText(date){
  const reference=dayNumberReference(date);
  if(!reference)return "暂无可用于本日期的已确认编号，请按原始记录本人填写；已有编号保留，不按日历补造研究日。";
  const origin="最近已本人确认的记录";
  return `${origin}为 ${reference.date}＝Day${reference.day}；本日期仅建议 Day ${dayNumberSuggestion(date)}，仍须本人确认。日期有间隔也不补造中间研究日，已有记录编号保留。`;
}
function refreshResearchDayEntry(){
  const box=$("researchDayResumeNotice"),text=$("researchDayResumeText"),button=$("startTodayResearchDay");
  if(!box||!text||!button)return;
  const today=todayInZone();
  const show=!!currentDate&&currentDate!==today;
  box.classList.toggle("hidden",!show);
  if(!show)return;
  const draft=currentRecord?.status==="draft";
  text.textContent=`当前仍是 ${currentDate}${draft?"（已恢复草稿）":""}，本地今天是 ${today}。${dirty?"本页还有未确认保存的输入。":""}只有主睡眠醒来后才开始今日（夜班前预睡、被叫班打断且不足3小时的睡眠不算）；尚未睡醒就继续当前页。`;
  button.textContent=`已主睡眠醒来 → 开始今日（${today}）`;
  button.disabled=researchDayEntryBusy||!!(importBusy||maintenanceBusy||navigationBusy||projectsBusy||cogRun||dayNumberConfirmBusy);
}
async function startTodayResearchDay(){
  if(researchDayEntryBusy||importBusy||maintenanceBusy||navigationBusy||projectsBusy||cogRun||dayNumberConfirmBusy){toast("请先完成当前保存、编号确认或测量");return false;}
  if(!db||!currentRecord||!currentDate){toast("本机资料尚未就绪，不能切换研究日");return false;}
  const today=todayInZone();
  if(currentDate===today){refreshResearchDayEntry();return true;}
  researchDayEntryBusy=true;
  try{
    // Clicking this labelled button is the explicit acknowledgement of waking.
    // loadDate saves dirty input first and refuses the switch on !saved||dirty.
    const loaded=await loadDate(today,{remember:true});
    if(loaded){switchTab("daily");window.scrollTo({top:0,behavior:"smooth"});toast("已打开今日研究日；已有记录保留，新编号建议仍须本人确认");}
    return loaded;
  }catch(error){console.error(error);toast("今日研究日尚未打开，当前输入保留");return false;}
  finally{researchDayEntryBusy=false;refreshResearchDayEntry();}
}
let dayNumberConfirmBusy=false;
async function waitForDayNumberDraftSaves(timeoutMs=8000){
  const started=Date.now();
  while(pendingDraftSaves.size){
    const remaining=timeoutMs-(Date.now()-started);
    if(remaining<=0){const e=new Error("草稿保存仍未确认，编号没有更改。当前输入仍在本页，请先用文字保留；不要重复点击或导入。");e.name="DayNumberWaitTimeout";throw e;}
    let timer;
    try{
      await Promise.race([Promise.all([...pendingDraftSaves]),new Promise((_,reject)=>{
        timer=setTimeout(()=>{const e=new Error("草稿保存仍未确认，编号没有更改。当前输入仍在本页，请先用文字保留；不要重复点击或导入。");e.name="DayNumberWaitTimeout";reject(e);},remaining);
      })]);
    }finally{clearTimeout(timer);}
  }
}
let maintenanceBusy=false;
let navigationBusy=false;
let dailyEditGeneration=0;
const pendingDraftSaves=new Set();
function beginMaintenanceUI(){
  maintenanceBusy=true;clearTimeout(draftTimer);
  const previous=[...document.body.children].filter(el=>!["SCRIPT","DIALOG"].includes(el.tagName)).map(el=>[el,el.inert]);
  previous.forEach(([el])=>el.inert=true);
  return ()=>{previous.forEach(([el,inert])=>el.inert=inert);maintenanceBusy=false;refreshResearchDayEntry();};
}
function storageWarning(message=null){
  const box=$("storageWarning");if(!box)return;
  box.textContent=message||"";box.classList.toggle("hidden",!message);
}
function atomicStores(names,enqueue){
  return new Promise((resolve,reject)=>{
    let tx,value,failure=null;
    const fail=e=>{failure??=e;try{tx.abort();}catch(_){};};
    try{
      tx=db.transaction(names,"readwrite");
      tx.onerror=e=>fail(e.target?.error||tx.error||new Error("本地事务保存失败"));
      tx.onabort=()=>reject(failure||tx.error||new Error("本地事务已取消"));
      tx.oncomplete=()=>resolve(value);
      enqueue(tx,x=>value=x,fail);
    }catch(e){if(tx)fail(e);else reject(e);}
  });
}
function readInTransaction(tx,specs,ready,fail){
  const values={},remaining={count:specs.length};
  specs.forEach(([name,store,key,all])=>{
    const req=all?tx.objectStore(store).getAll():tx.objectStore(store).get(key);
    req.onsuccess=()=>{values[name]=req.result;if(--remaining.count===0){try{ready(values);}catch(e){fail(e);}}};
  });
}
async function waitForDraftSaves(){await Promise.all([...pendingDraftSaves]);}

async function saveDraft(){
  if(maintenanceBusy||importBusy||!currentDate||!currentRecord)return false;
  const date=currentDate,generation=dailyEditGeneration,record=deepClone(currentRecord),recoveryToken=inputRecoveryToken(currentDate);
  record.status="draft";record.updatedAt=nowIso();
  let task;
  task=(async()=>{
    try{
      await dbPut("drafts",record);
      acknowledgeInputRecovery(date,recoveryToken);rememberConfirmedResearchDay(record);
      if(currentDate===date&&dailyEditGeneration===generation){currentRecord.status="draft";currentRecord.updatedAt=record.updatedAt;dirty=false;setSaveState("saved","草稿已保存");}
      storageWarning();
      try{await renderDailyHistory();}catch(e){console.error(e);}
      return true;
    }catch(e){
      console.error(e);
      if(currentDate===date&&dailyEditGeneration===generation){dirty=true;setSaveState("error","草稿保存尚未确认，请先保留文字");}
      return false;
    }finally{pendingDraftSaves.delete(task);}
  })();
  pendingDraftSaves.add(task);return await task;
}

async function formalSave(){
  if(importBusy||maintenanceBusy||navigationBusy||projectsBusy||cogRun){toast("请先完成当前操作");return false;}
  clearTimeout(draftTimer);normalizeTimeInputs(form);currentRecord=readDailyForm();
  const check=validateDaily(currentRecord);showValidation(check);
  if(check.errors.length){if(usesV14(currentRecord)){if(currentRecord.dayNumbering?.source!=="user_confirmed"&&!(await confirmDayNumber()))return await v15SaveIncomplete(check,"研究序号尚未确认");return await v15SaveIncomplete(check);}setSaveState("error","存在必填或逻辑错误");return false;}
  if(check.warnings.length&&!usesV14(currentRecord)){const ok=await askDialog("有提醒，仍要正式保存吗?",`<ul style="margin:0 0 0 18px;padding:0">${check.warnings.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`,{ok:"确认保存"});if(!ok)return false;}
  if(currentRecord.dayNumbering?.source!=="user_confirmed"&&!(await confirmDayNumber())){if(usesV14(currentRecord))return await v15SaveIncomplete(check,"研究序号尚未确认");return false;}
  if(usesV14(currentRecord)&&await v15UnchangedFinal(check))return true;
  const restore=beginMaintenanceUI();let committed=false;
  try{
    await waitForDraftSaves();const proposed=readDailyForm(),recoveryToken=inputRecoveryToken(currentDate);
    const result=await atomicStores(["daily","drafts","revisions","settings"],(tx,done,fail)=>{
      readInTransaction(tx,[["old","daily",proposed.date],["savedSettings","settings","main"],["dailyRows","daily",null,true],["draftRows","drafts",null,true]],({old,savedSettings,dailyRows,draftRows})=>{
        const r=deepClone(proposed),at=nowIso();
        if(r.dayNumbering?.source==="user_confirmed"){
          const conflicts=effectiveNumberRows(dailyRows,draftRows).filter(x=>x.date!==r.date&&Number(x.day)===Number(r.day));
          if(conflicts.length)throw new Error(`Day ${r.day} 已被其他日期使用，请重新核对研究序号`);
        }
        if(old)tx.objectStore("revisions").add({id:uid("rev"),date:r.date,revision:old.revision||1,archivedAt:at,reason:"正式记录被后续版本替代",snapshot:old});
        r.status="final";r.revision=(old?.revision||0)+1;r.createdAt=old?.createdAt||r.createdAt;r.submittedAt=at;r.updatedAt=at;
        const nextSettings={...(savedSettings||settings),lastResearchDate:r.date};
        tx.objectStore("daily").put(r);tx.objectStore("drafts").delete(r.date);tx.objectStore("settings").put(nextSettings);done({record:r,settings:nextSettings});
      },fail);
    });
    committed=true;acknowledgeInputRecovery(proposed.date,recoveryToken);settings=result.settings;rememberConfirmedResearchDay(result.record);populateDaily(result.record);storageWarning();
    if(usesV14(result.record)){const vt=await v15AddVersion(result.record,check);setSaveState("saved",`已保存 · 完整${vt?` · 版本 ${vt}`:""}`);showValidation(check);toast(check.warnings.length?`已保存（完整）；有 ${check.warnings.length} 条提醒，点下方提示可跳过去`:"已保存（完整）");}else{setSaveState("saved",`正式保存 · v${result.record.revision}`);toast("本日记录已正式保存");}
    try{await renderDailyHistory();}catch(e){console.error(e);toast("记录已保存，历史列表刷新未完成，请重开核对");}
    return true;
  }catch(e){console.error(e);if(!committed){dirty=true;setSaveState("error","正式保存失败，当前输入仍保留");toast("未提交任何保存变更，请保留当前输入后重试");}return false;}
  finally{restore();}
}

async function loadDate(date,{remember=false}={}){
  if(!date||navigationBusy)return false;
  navigationBusy=true;
  const priorInert=[...document.body.children].filter(el=>!["SCRIPT","DIALOG"].includes(el.tagName)).map(el=>[el,el.inert]);
  priorInert.forEach(([el])=>el.inert=true);
  const previous=currentDate;
  try{
    if(dirty&&currentDate){const saved=await saveDraft();if(!saved||dirty){$("researchDate").value=v15Cal(previous);toast("当前输入尚未保存，已停止切换研究日");return false;}}
    await refreshConfirmedResearchDays();
    const [draft,final]=await Promise.all([dbGet("drafts",date),dbGet("daily",date)]);
    const recovered=recoverableInput(date,draft||final),r=recovered?await commitRecoveredInput(recovered):(draft||final||blankDaily(date));
    r.day=researchDayNumber(date,r);clearGeneratedText();populateDaily(r);$("cogDate").value=date;
    if(remember&&settings.lastResearchDate!==date){
      const nextSettings={...settings,lastResearchDate:date};
      try{await dbPut("settings",nextSettings);settings=nextSettings;storageWarning();}
      catch(e){console.error(e);storageWarning("本地记录可读取，但当前写入失败。先导出已有JSON备份；下次打开可能需要重新选择研究日。");}
    }
    setSaveState(recovered||draft||final?"saved":"",recovered?"离开前输入已恢复并保存草稿":(draft?"已载入未提交草稿":(final?`已载入正式记录 v${final.revision}`:"新研究日")));if(recovered){storageWarning(r.audit?.inputRecoveries?.at(-1)?.archivedDraftId?"输入已恢复并保存；恢复前已存草稿完整保留在修改历史，完整JSON包含两份。":"离开前尚未确认的输入已恢复并保存草稿。请仍保留每日JSON备份。");}refreshResearchDayEntry();return true;
  }catch(e){console.error(e);$("researchDate").value=v15Cal(previous);if(e.name==="InputRecoveryCommitError"){setSaveState("error","输入恢复未完成，原草稿和恢复副本均保留");storageWarning("输入恢复未完成；没有覆盖原草稿，未清除恢复副本。请保留当前页面与完整JSON，稍后重开同一入口。");}else if(e.name==="InputRecoveryChanged"){storageWarning(e.message);}toast("读取目标研究日失败，当前页面保持原样");return false;}
  finally{priorInert.forEach(([el,inert])=>el.inert=inert);navigationBusy=false;refreshResearchDayEntry();}
}

async function saveSettings(){
  if(importBusy||maintenanceBusy||navigationBusy||projectsBusy||cogRun){toast("请先完成当前操作");return false;}
  const day1=$("setDay1").value;
  if(day1&&!backupDate(day1)){toast("Day 1可留空；填写时须是有效日期");return false;}
  if(dirty){const saved=await saveDraft();if(!saved||dirty){toast("当前输入未保存，设置没有改变");return false;}}
  const next={...settings,day1Date:day1||null,phase:$("setPhase").value,employmentPhase:$("setEmployment").value,timezone:$("setTimezone").value,showAnchors:$("setAnchors").checked,showCogResults:$("setCogResults").checked};
  const restore=beginMaintenanceUI();let committed=false;
  try{
    await waitForDraftSaves();await dbPut("settings",next);committed=true;settings=next;storageWarning();applySettingsUI();await loadDate(currentDate);toast("设置已保存；今后记录会快照当前阶段");return true;
  }catch(e){console.error(e);if(!committed)applySettingsUI();toast(committed?"设置已保存，页面刷新未完成，请重开核对":"设置保存失败，原设置保持不变");return committed;}
  finally{restore();}
}

async function correctResearchDate(){
  if(importBusy||maintenanceBusy||navigationBusy||projectsBusy||cogRun){toast("请先完成当前操作");return false;}
  if(dirty){const saved=await saveDraft();if(!saved||dirty){toast("当前输入未保存，已停止日期更正");return false;}}
  const from=$("correctDateFrom").value,to=$("correctDateTo").value;
  if(!backupDate(from)||!backupDate(to)){toast("请填写有效的误填日期和正确研究日");return false;}if(from===to){toast("两个日期相同，无需更正");return false;}
  let preflight;
  try{preflight=await Promise.all([dbGet("daily",from),dbGet("drafts",from),dbGet("daily",to),dbGet("drafts",to),dbAll("cogSessions"),dbAll("cogDrafts")]);}
  catch(e){console.error(e);toast("读取日期对应记录失败，本次没有更改任何记录");return false;}
  const [sourceFinal,sourceDraft,targetFinal,targetDraft,cogSessions,cogDrafts]=preflight;
  const linkedCog=cogSessions.filter(x=>x.researchDate===from),linkedCogDrafts=cogDrafts.filter(x=>x.researchDate===from);
  if(!sourceFinal&&!sourceDraft&&!linkedCog.length&&!linkedCogDrafts.length){toast(`${from}没有可迁移的记录`);return false;}
  const sourceParts=[sourceFinal?"正式记录":"",sourceDraft?"草稿":""].filter(Boolean).join("和")||"无每日记录";
  const targetWarning=(targetFinal||targetDraft)?`<div class="notice bad"><strong>${esc(to)}已有${targetFinal?"正式记录":""}${targetFinal&&targetDraft?"和":""}${targetDraft?"草稿":""}。</strong>继续会以${esc(from)}的记录替换目标当前版本；目标原版本会保存在修改历史中。</div>`:"";
  const ok=await askDialog("确认研究日期更正",`<p><strong>${esc(from)} → ${esc(to)}</strong></p><p>将迁移：${esc(sourceParts)}；已完成认知场次 ${linkedCog.length} 个；未完成认知场次 ${linkedCogDrafts.length} 个。</p>${targetWarning}<p>建议确认已经导出过完整JSON备份。</p>`,{ok:"确认迁移"});if(!ok)return false;
  const restore=beginMaintenanceUI();let committed=false;
  try{
    await waitForDraftSaves();
    const beforeDateRecovery=readInputRecovery();
    const nextSettings=await atomicStores(STORES,(tx,done,fail)=>{
      readInTransaction(tx,[["sourceFinal","daily",from],["sourceDraft","drafts",from],["targetFinal","daily",to],["targetDraft","drafts",to],["sessions","cogSessions",null,true],["cogDrafts","cogDrafts",null,true],["savedSettings","settings","main"]],values=>{
        for(const [k,prior] of Object.entries({sourceFinal,sourceDraft,targetFinal,targetDraft}))if(!sameBackupValue(values[k],prior))throw new Error("日期对应的记录已变化，请重新检查再更正");
        const sessions=values.sessions.filter(x=>x.researchDate===from),draftSessions=values.cogDrafts.filter(x=>x.researchDate===from);
        if(!sameBackupValue(sessions,linkedCog)||!sameBackupValue(draftSessions,linkedCogDrafts))throw new Error("认知场次已变化，请重新检查再更正");
        const at=nowIso(),auditEntry={from,to,correctedAt:at,appVersion:APP_VERSION};
        for(const [record,date,reason] of [[values.sourceFinal,from,`研究日期更正前保留：${from}→${to}`],[values.sourceDraft,from,`研究日期更正前保留草稿：${from}→${to}`],[values.targetFinal,to,`研究日期更正时目标原记录被替换：${from}→${to}`],[values.targetDraft,to,`研究日期更正时目标原草稿被替换：${from}→${to}`]])if(record)tx.objectStore("revisions").add({id:uid("rev"),date,revision:record.revision||0,archivedAt:at,reason,snapshot:record});
        if(values.sourceFinal||values.sourceDraft){
          tx.objectStore("daily").delete(to);tx.objectStore("drafts").delete(to);
          const move=(record,status)=>{const x=deepClone(record);x.id=`day_${to}`;x.date=to;x.day=researchDayNumber(to,record);x.status=status;x.appVersion=APP_VERSION;x.updatedAt=at;x.audit={...(x.audit||{}),dateCorrections:[...((x.audit||{}).dateCorrections||[]),auditEntry]};x.derived=computeDerived(x);return x;};
          let movedFinal=null;if(values.sourceFinal){movedFinal=move(values.sourceFinal,"final");movedFinal.revision=Math.max(Number(values.sourceFinal.revision||1),Number(values.targetFinal?.revision||0)+1);tx.objectStore("daily").put(movedFinal);}
          if(values.sourceDraft){const moved=move(values.sourceDraft,"draft");moved.revision=movedFinal?.revision??values.sourceDraft.revision??0;tx.objectStore("drafts").put(moved);}
          tx.objectStore("daily").delete(from);tx.objectStore("drafts").delete(from);
        }
        for(const [store,rows] of [["cogSessions",sessions],["cogDrafts",draftSessions]])for(const s of rows){const moved=deepClone(s);moved.researchDate=to;moved.audit={...(moved.audit||{}),dateCorrections:[...((moved.audit||{}).dateCorrections||[]),auditEntry]};tx.objectStore(store).put(moved);}
        tx.objectStore("milestones").add({id:uid("event"),at,type:"研究日期更正",note:`${from} → ${to}；认知场次${sessions.length+draftSessions.length}`,createdAt:at});
        const next={...(values.savedSettings||settings),lastResearchDate:to};tx.objectStore("settings").put(next);done(next);
      },fail);
    });
    committed=true;if(beforeDateRecovery&&[from,to].includes(beforeDateRecovery.record.date))acknowledgeInputRecovery(beforeDateRecovery.record.date,beforeDateRecovery.token);settings=nextSettings;dirty=false;storageWarning();clearGeneratedText();await loadDate(to);
    try{await Promise.all([renderDailyHistory(),renderCogHistory(),renderMilestones()]);}catch(e){console.error(e);}
    toast(`已将${from}完整更正为${to}`);return true;
  }catch(e){console.error(e);await askDialog(committed?"日期已更正，刷新未完成":"日期更正未提交",`<p>${esc(e.message||String(e))}</p><p>${committed?"已保存，请重开同一入口核对。":"原记录和日期保持不变，请核对后重试。"}</p>`,{hideCancel:true});return committed;}
  finally{restore();}
}

async function init(){
  try{
    db=await openDatabase();const saved=await dbGet("settings","main");settings={...DEFAULT_SETTINGS,...(saved||{})};ensureProjectSettings();applySettingsUI();bindEvents();
    try{await dbPut("settings",settings);}catch(e){console.error(e);storageWarning("本地记录可读取，但当前写入失败。请先导出已有JSON备份，暂不开始新的测量。");}
    const today=todayInZone(),initialDate=await chooseInitialResearchDate(today);
    $("cogDate").value=initialDate;$("weekEnd").value=today;$("milestoneDate").value=today;$("milestoneClock").value=`${pad2(new Date().getHours())}:${pad2(new Date().getMinutes())}`;
    await loadDate(initialDate,{remember:true});if(currentRecord&&currentRecord.dayNumbering?.source!=="user_confirmed")await confirmDayNumber();await Promise.all([renderDailyHistory(),renderCogHistory(),renderWeekly(),renderMilestones()]);
  }catch(e){console.error(e);setSaveState("error","本机资料尚未读取完成，不能确认保存");await askDialog("当前入口尚未就绪",`<p>${esc(e.message||String(e))}</p><p>请保留当前输入和已有JSON，在同一主屏幕入口重开；不要清理网站数据。可先用“保留当前输入”另存文字。</p>`,{hideCancel:true});}
}

// Minimal day-number confirmation fragment. The host supplies maintenanceBusy,
// importBusy and beginMaintenanceUI(); its restore function releases the lock.
function updateDayNumberUI(record=currentRecord){
  const number=$("dayNumber"),state=$("dayNumberSource");
  if(number)number.textContent=record?.day??"—";
  if(!state)return;
  const source=record?.dayNumbering?.source;
  const calendar=record?.date?calendarDayNumber(record.date):null;
  state.textContent=record?.dayNumbering?.suggestionStatus==="unresolved_history"?"编号待本人填写／确认":source==="historical_anchor_suggestion"?"历史确认锚点推算，待本人确认":source==="calendar_suggestion"?"日历建议，待确认":
    source==="user_confirmed"?"本人已确认":"保留已有编号";
  if(Number.isSafeInteger(calendar)&&Number.isSafeInteger(Number(record?.day))&&Number(record?.day)>0&&Number(record?.day)!==calendar)
    state.textContent+=`（日历历时 ${calendar} 天）`;
  state.dataset.source=source||"preserved_existing";
}

// Day-number correction is metadata-only for an existing final; its full old version is archived.
function effectiveNumberRows(dailyRows,draftRows){
  const rows=new Map(dailyRows.map(row=>[row.date,row]));
  for(const row of draftRows){
    if(!rows.has(row.date)||(row.dayNumbering?.source==="user_confirmed"&&Number.isSafeInteger(Number(row.day))&&Number(row.day)>0))rows.set(row.date,row);
  }
  return [...rows.values()];
}
function confirmedDayDraftTransaction(record){
  const candidate=deepClone(record);
  return atomicStores(["daily","drafts","revisions"],(tx,done,fail)=>{
    readInTransaction(tx,[["oldFinal","daily",candidate.date],["dailyRows","daily",null,true],["draftRows","drafts",null,true]],values=>{
      const conflicts=effectiveNumberRows(values.dailyRows,values.draftRows).filter(row=>row.date!==candidate.date&&Number(row.day)===candidate.day);
      if(conflicts.length)throw new Error(`Day ${candidate.day} 已由 ${[...new Set(conflicts.map(row=>row.date))].join("、")} 的当前确认记录使用。本次未更改编号。`);
      const old=values.oldFinal;
      if(old&&Number(old.day)!==candidate.day){
        const at=candidate.updatedAt||nowIso();
        tx.objectStore("revisions").add({id:uid("rev"),date:old.date,revision:old.revision||1,archivedAt:at,reason:"本人更正研究编号前保留完整正式版本",snapshot:deepClone(old)});
        const corrected=deepClone(old),entry={from:old.day,to:candidate.day,correctedAt:at,reason:"本人确认的编号同步至正式记录元数据",appVersion:APP_VERSION};
        corrected.day=candidate.day;corrected.dayNumbering=deepClone(candidate.dayNumbering);corrected.updatedAt=at;corrected.appVersion=APP_VERSION;corrected.revision=(old.revision||1)+1;
        corrected.audit={...(old.audit||{}),dayNumberChanges:[...((old.audit||{}).dayNumberChanges||[]),entry]};
        tx.objectStore("daily").put(corrected);candidate.revision=corrected.revision;
      }
      tx.objectStore("drafts").put(candidate);done(deepClone(candidate));
    },fail);
  });
}

async function confirmDayNumber(){
  if(dayNumberConfirmBusy){toast("正在等待现有草稿保存确认，请先保留当前输入");return false;}
  if(importBusy||maintenanceBusy||navigationBusy||cogRun||projectsBusy){toast("请等待当前保存或导入完成");return false;}
  if(!db||!currentDate||!currentRecord){toast("请先打开当前研究日");return false;}
  clearTimeout(draftTimer);
  const clickedDate=currentDate;
  dayNumberConfirmBusy=true;
  let restore=()=>{},committed=false;
  try{
    // Do not make the page inert while an earlier native acknowledgement is
    // outstanding. A bounded wait keeps the current input accessible on failure.
    await waitForDayNumberDraftSaves();
    if(currentDate!==clickedDate)throw new Error("等待期间研究日已切换，本次没有更改编号，请核对当前日期");
    if(importBusy||maintenanceBusy||navigationBusy||cogRun||projectsBusy)throw new Error("另一个操作仍在进行，本次没有更改编号");
    if(typeof $("messageDialog")?.showModal!=="function")throw new Error("当前页面不能显示编号确认窗口，本次没有更改编号；请先用文字保留研究日期和本人确认的编号");
    restore=beginMaintenanceUI();
    // This clone reads the still-visible input without changing currentRecord.
    const candidate=readDailyForm(),anchor=candidate.date;
    const before=Number.isSafeInteger(Number(candidate.day))&&Number(candidate.day)>0?Number(candidate.day):null;
    const calendar=calendarDayNumber(anchor);
    const accepted=await askDialog("确认研究序号",`
      <p>研究日期：<strong>${esc(v15Label(anchor))}</strong>；当前 Day：<strong>${esc(before)}</strong>。</p>
      <p>${calendar===null?"Day 1 尚未配置，不按日历生成编号。":`Day 1 仅供参考：日历历时 ${esc(calendar)} 天。`}研究日可以跨自然日；请按实际已经开启的研究周期确认，不为日历缺口补造一天。</p>
      <p>${esc(dayNumberReferenceText(anchor))}</p>
      <label for="confirmedDayInput">确认的研究序号</label>
      <input id="confirmedDayInput" type="number" min="1" step="1" inputmode="numeric" value="${esc(before??"")}" style="width:100%;margin:6px 0 12px">
      <label for="confirmedDayReason">确认依据</label>
      <select id="confirmedDayReason" style="width:100%;margin:6px 0 12px">
        <option value="核对当前研究日">核对当前研究日</option>
        <option value="前一研究日跨日延长">前一研究日跨日延长</option>
        <option value="核对旧记录">核对旧记录</option>
        <option value="其他">其他</option>
      </select>
      <label for="confirmedDayNote">补充说明（可不填）</label>
      <input id="confirmedDayNote" type="text" maxlength="160" style="width:100%;margin:6px 0">
      <p>保存本人的编号确认。如已有正式记录，只更正它的编号并将更正前完整版本留入修改历史，其余分值不改；本页未正式提交的内容仍是草稿。日期、Day 1 和其他研究日不改变。</p>
    `,{ok:"确认并保存草稿",cancel:"取消"});
    if(!accepted){
      if(dirty)setSaveState("","编号未更改；当前输入尚未保存");
      return false;
    }
    const text=String($("confirmedDayInput")?.value??"").trim();
    const selected=Number(text);
    if(!/^\d+$/.test(text)||!Number.isSafeInteger(selected)||selected<1){
      if(dirty)setSaveState("","编号未更改；当前输入尚未保存");
      toast("研究序号须为大于0的整数；本次未保存");return false;
    }
    const priorFinalForNumber=await dbGet("daily",anchor);
    if(candidate.dayNumbering?.source==="user_confirmed"&&before===selected&&(!priorFinalForNumber||Number(priorFinalForNumber.day)===selected)){
      if(dirty)setSaveState("","编号已确认；当前输入尚未保存");
      toast("这个研究序号已确认；未新增修改日志");return true;
    }
    if(candidate.audit?.dayNumberChanges!==undefined&&!Array.isArray(candidate.audit.dayNumberChanges)){
      throw new Error("既有编号日志格式异常；本次未覆盖，请保留原备份");
    }
    const category=$("confirmedDayReason")?.value||"核对当前研究日";
    const note=String($("confirmedDayNote")?.value??"").trim();
    const reason=note?`${category}：${note}`:category;
    const changedAt=nowIso();
    const entry={id:uid("day_confirmation"),from:before,to:selected,researchDate:anchor,
      changedAt,appVersion:APP_VERSION,reason,calendarSuggestion:calendar,
      day1DateAtConfirmation:settings.day1Date,source:"user_confirmed"};
    candidate.day=selected;
    candidate.dayNumbering={...(candidate.dayNumbering||{}),source:"user_confirmed",
      confirmedAt:changedAt,calendarDayAtConfirmation:calendar,
      day1DateAtConfirmation:settings.day1Date,reason};
    candidate.audit={...(candidate.audit||{}),dayNumberChanges:[
      ...(candidate.audit?.dayNumberChanges||[]),entry]};
    candidate.status="draft";
    candidate.updatedAt=changedAt;
    candidate.appVersion=APP_VERSION;
    if(currentDate!==anchor||currentRecord.date!==anchor)throw new Error("当前研究日已改变，序号未保存，请重新核对");
    const recoveryToken=inputRecoveryToken(anchor);
    const saved=await confirmedDayDraftTransaction(candidate);
    acknowledgeInputRecovery(anchor,recoveryToken);
    // No currentRecord or form update occurs until the whole transaction commits.
    currentRecord=saved;
    rememberConfirmedResearchDay(saved);
    dirty=false;
    committed=true;
    clearGeneratedText();
    updateDayNumberUI(saved);
    setSaveState("saved","研究序号已确认，草稿已保存");
    toast("研究序号已确认，当前草稿已保存");
    try{await renderDailyHistory();}
    catch(error){console.error(error);toast("草稿已保存；列表刷新失败，可重开查看");}
    return true;
  }catch(error){
    console.error(error);
    if(!committed){setSaveState("error","序号未保存；当前输入保留");toast(error.message||"序号确认失败；当前输入保留");}
    else toast("序号草稿已保存；界面刷新未完成，请重开确认");
    return committed;
  }finally{
    try{restore();}finally{dayNumberConfirmBusy=false;refreshResearchDayEntry();}
  }
}

function blankDaily(date){
  return {
    schemaVersion:SCHEMA_VERSION,appVersion:APP_VERSION,protocolVersion:protocolForDate(date).version,
    id:`day_${date}`,date,day:dayNumberSuggestion(date),status:"draft",revision:0,
    dayNumbering:newDayNumbering(date),
    createdAt:nowIso(),updatedAt:nowIso(),submittedAt:null,
    context:{phase:settings.phase,employmentPhase:settings.employmentPhase,captureMode:"integrated_app",timezone:settings.timezone},
    capture:{},changeId:protocolForDate(date).changeId,m1:{},m2:{naps:[]},m3:{},m4:{events:[]},m5:{},m6:{},m7:{},m8:{phoneRuleText:settings.phoneRule,sleepThresholdHours:Number(settings.sleepFloorHours)},derived:{}
  };
}

function naiveMinute(dayOffset,time){ const t=timeToMinute(time); return t===null?null:Number(dayOffset||0)*1440+t; }
function computeDerived(r){
  const d={};
  if(r.m2.mainStatus==="记录"&&present(r.m2.mainStart)&&present(r.m2.mainEnd)){
    const s=timeToMinute(r.m2.mainStart),e=timeToMinute(r.m2.mainEnd),off=Number(r.m2.mainStartOffset??-1);
    d.mainSleepMinutes=e-(off*1440+s);
    if(d.mainSleepMinutes<=0) d.mainSleepMinutes=null;
  }else d.mainSleepMinutes=null;
  const napMins=(r.m2.naps||[]).map(segmentMinutes).filter(Number.isFinite); d.napMinutes=napMins.length?napMins.reduce((a,b)=>a+b,0):0;
  const validEvents=(r.m4.events||[]).map(e=>({...e,minutes:segmentMinutes(e)})).filter(e=>Number.isFinite(e.minutes));
  d.studyMinutes=validEvents.reduce((a,e)=>a+e.minutes,0); d.studyEpisodes=validEvents.length;
  d.longestStudyMinutes=validEvents.length?Math.max(...validEvents.map(e=>e.minutes)):0;
  d.subjectMinutes=Object.create(null); validEvents.forEach(e=>d.subjectMinutes[e.subject]=(d.subjectMinutes[e.subject]||0)+e.minutes);
  if(r.protocolVersion==="1.1.1"){
    d.researchMinutes=validEvents.filter(e=>RESEARCH_SUBJECTS.includes(e.subject)).reduce((sum,e)=>sum+e.minutes,0);
    d.originalCategoryMinutes=validEvents.filter(e=>ORIGINAL_SUBJECTS.includes(e.subject)).reduce((sum,e)=>sum+e.minutes,0);
  }
  if(usesProjectProtocol(r)){
    d.projectMinutes=Object.create(null);
    validEvents.filter(e=>e.projectId).forEach(e=>d.projectMinutes[e.projectId]=(d.projectMinutes[e.projectId]||0)+e.minutes);
  }
  const avail=num(r.m4.availableHours); d.utilization=avail&&avail>0?d.studyMinutes/(avail*60):null;
  const plan=num(r.m4.planHours); d.planCompletion=plan&&plan>0?d.studyMinutes/(plan*60):null;
  const firstStudy=validEvents.length?Math.min(...validEvents.map(e=>naiveMinute(e.dayOffset,e.start))):null;
  const firstAvail=r.m4.firstAvailableStatus==="时刻"?naiveMinute(r.m4.firstAvailableOffset,r.m4.firstAvailableTime):null;
  d.startDelayMinutes=firstStudy!==null&&firstAvail!==null?firstStudy-firstAvail:null;
  d.startCensored=!validEvents.length&&r.m4.noStudyReason==="有机会未启动";
  d.sleepFloor=d.mainSleepMinutes===null?"NA_u":(d.mainSleepMinutes>=Number(r.m8?.sleepThresholdHours??settings.sleepFloorHours)*60?1:0);
  return d;
}

function normalizeBranches(r){
  if(r.m1.special==="无") r.m1.specialSummary="NA_s";
  if(r.m2.mainStatus!=="记录"){ r.m2.mainStart=r.m2.mainEnd=r.m2.mainStartOffset="NA_u"; }
  if(r.m3.status!=="记录"){
    const c=r.m3.status||null; r.m3.kss=c; r.m3.recovery=c; r.m3.vitality=c;
  }
  if(r.m4.planStatus!=="有计划") r.m4.planHours="NA_s";
  if(r.m4.firstAvailableStatus!=="时刻"){
    const c=r.m4.firstAvailableStatus||null; r.m4.firstAvailableTime=c; r.m4.firstAvailableOffset=c; r.m4.firstAvailableNote=c;
  }
  if((r.m4.events||[]).length){ r.m4.noStudyReason="NA_s"; r.m4.noStudyNote="NA_s"; }
  if(["离职适应","脱产备考","在校"].includes(r.context.employmentPhase)){ r.m4.lossSecondary="NA_s"; r.m4.lossSecondaryNote="NA_s"; }
  // PLO work-status value preservation clarification 2026-10-19
  // M1 is a label, never evidence that actual driving was zero. Preserve M6 values and missingness.
  if(r.m7.planned!=="是"){ r.m7.clarity="NA_s"; r.m7.satisfaction="NA_s"; }
  if(!(r.m4.events||[]).length) r.m7.dropped="NA_s";
  if(r.m7.dropped!=="是"){
    r.m7.dropTime=r.m7.causeClarity=r.m7.adjusted=r.m7.strategy=r.m7.reentered="NA_s";
  }else if(r.m7.dropTimeUnknown){ r.m7.dropTime="NA_u"; }
  if(r.m7.adjusted!=="是"){ r.m7.strategy="NA_s"; r.m7.reentered="NA_s"; }
  if(usesPatchProtocol(r)){
    if(!(r.m4.events||[]).length)r.m8.phoneRule="NA_s";
    else if(r.m8.phoneRule==="NA_s")r.m8.phoneRule=null;
    r.m8.phoneRuleNAReason=r.m8.phoneRule==="NA_s"?(usesProjectProtocol(r)?"no_study_or_project":"no_study_or_research"):null;
    r.m8.intentionNAReason=r.m8.intention==="NA_s"?"condition_not_triggered":null;
  }
  if(!usesV12(r)) V12_FIELDS.forEach(([m,k])=>{ if(r[m]&&r[m][k]===null) delete r[m][k]; });
  r.derived=computeDerived(r); r.m8.sleepFloor=r.derived.sleepFloor;
  return r;
}

function readDailyForm(){
  const base=currentRecord?deepClone(currentRecord):blankDaily(currentDate);
  if(currentRecord){
    base.id=currentRecord.id; base.createdAt=currentRecord.createdAt; base.revision=currentRecord.revision||0;
    base.capture=deepClone(currentRecord.capture||{}); base.status=currentRecord.status||"draft"; base.submittedAt=currentRecord.submittedAt||null;
  }
  const seen=new Set();
  form.querySelectorAll("[name]").forEach(el=>{
    if(seen.has(el.name)) return; seen.add(el.name); let v=null;
    if(el.type==="radio"){ const c=form.querySelector(`[name="${CSS.escape(el.name)}"]:checked`); v=c?c.value:null; }
    else if(el.type==="checkbox") v=el.checked;
    else v=el.value===""?null:(el.type==="number"?Number(el.value):el.value);
    pathSet(base,el.name,v);
  });
  base.m2.naps=readNaps(); base.m4.events=readEvents();
  base.date=currentDate; base.day=researchDayNumber(currentDate,base); base.updatedAt=nowIso();
  base.appVersion=APP_VERSION; base.protocolVersion=currentRecord?.protocolVersion||PROTOCOL_VERSION; base.schemaVersion=SCHEMA_VERSION;
  base.context={phase:settings.phase,employmentPhase:settings.employmentPhase,captureMode:"integrated_app",timezone:settings.timezone,...(base.context||{})};
  base.m3.capturedAt=base.capture?.m3?.firstChangedAt||null;
  return normalizeBranches(base);
}

function setRadio(name,value){
  form.querySelectorAll(`[name="${CSS.escape(name)}"]`).forEach(x=>x.checked=String(x.value)===String(value));
}
function setControl(name,value){
  const els=form.querySelectorAll(`[name="${CSS.escape(name)}"]`); if(!els.length)return;
  const first=els[0]; if(first.type==="radio") setRadio(name,value);
  else if(first.type==="checkbox") first.checked=!!value;
  else if(first.tagName==="SELECT") first.value=value===null||value===undefined?"":String(value);
  else first.value=(value===null||value===undefined||["NA_s","NA_u"].includes(value))?"":value;
}
function populateDaily(r){
  isPopulating=true; dailyEditGeneration++;currentRecord=deepClone(r); currentDate=r.date; $("researchDate").value=v15Cal(r.date); updateDayNumberUI(currentRecord);
  form.reset();
  form.querySelectorAll("[name]").forEach(el=>setControl(el.name,pathGet(r,el.name)));
  renderNaps(r.m2.naps||[]); renderEvents(r.m4.events||[]); applyBranchUI(); updateDerivedUI(r); updateProgress(r);
  $("m3CapturedAt").textContent=r.m3?.capturedAt?formatDateTime(r.m3.capturedAt):"尚未记录";
  isPopulating=false; dirty=false;
}

async function upgradeCurrentProtocol(){
  if(!currentRecord||usesProjectProtocol(currentRecord))return;
  clearTimeout(draftTimer);
  const previous=dirty?readDailyForm():deepClone(currentRecord),at=nowIso();
  try{
    await dbPut("revisions",{id:uid("rev"),date:previous.date,revision:previous.revision||0,archivedAt:at,reason:`协议${previous.protocolVersion}→${PROTOCOL_VERSION_V112}前保留`,snapshot:deepClone(previous)});
    const updated=deepClone(previous);
    updated.protocolVersion=PROTOCOL_VERSION_V112;updated.appVersion=APP_VERSION;updated.changeId=CHANGE_ID_V112;
    updated.m8.phoneRuleText=settings.phoneRule;updated.m8.sleepThresholdHours=Number(settings.sleepFloorHours);
    updated.audit={...(updated.audit||{}),protocolChanges:[...((updated.audit||{}).protocolChanges||[]),{from:previous.protocolVersion,to:PROTOCOL_VERSION_V112,changedAt:at,changeId:CHANGE_ID_V112}]};
    updated.status="draft";updated.updatedAt=at;normalizeBranches(updated);
    await dbPut("drafts",updated);populateDaily(updated);clearGeneratedText();
    setSaveState("saved","已切换新协议草稿");await renderDailyHistory();toast("原记录已留快照，请检查后正式保存");
  }catch(e){console.error(e);setSaveState("error","协议切换未完成");toast("切换失败，请保持当前页面并备份");}
}

async function upgradeToV12(){
  const target=currentRecord?protocolForDate(currentRecord.date):null;
  if(!currentRecord||currentRecord.protocolVersion===target.version||!usesProjectProtocol(currentRecord)||!(currentRecord.date>=V12_START_DATE))return;
  clearTimeout(draftTimer);
  const previous=dirty?readDailyForm():deepClone(currentRecord),at=nowIso();
  try{
    await dbPut("revisions",{id:uid("rev"),date:previous.date,revision:previous.revision||0,archivedAt:at,reason:`协议${previous.protocolVersion}→${target.version}前保留`,snapshot:deepClone(previous)});
    const updated=deepClone(previous);
    updated.protocolVersion=target.version;updated.appVersion=APP_VERSION;updated.changeId=target.changeId;
    updated.audit={...(updated.audit||{}),protocolChanges:[...((updated.audit||{}).protocolChanges||[]),{from:previous.protocolVersion,to:target.version,changedAt:at,changeId:target.changeId}]};
    updated.status="draft";updated.updatedAt=at;normalizeBranches(updated);
    await dbPut("drafts",updated);populateDaily(updated);clearGeneratedText();
    setSaveState("saved",`已切换协议 v${target.version} 草稿`);await renderDailyHistory();toast("原记录已留快照；请补填新增项后正式保存");
  }catch(e){console.error(e);setSaveState("error","协议切换未完成");toast("切换失败，请保持当前页面并备份");}
}

function radioValue(name){ return form.querySelector(`[name="${CSS.escape(name)}"]:checked`)?.value||null; }
function toggleBlock(id,show){ $(id)?.classList.toggle("hidden",!show); $(id)?.querySelectorAll("input,select,textarea").forEach(x=>x.disabled=!show); }
function applyBranchUI(){
  const special=radioValue("m1.special"); toggleBlock("specialSummaryField",special!=="无");
  toggleBlock("mainSleepTimes",radioValue("m2.mainStatus")==="记录");
  toggleBlock("m3Scores",radioValue("m3.status")==="记录");
  toggleBlock("planHoursField",radioValue("m4.planStatus")==="有计划");
  toggleBlock("firstAvailableFields",radioValue("m4.firstAvailableStatus")==="时刻");
  toggleBlock("noStudyField",$("eventList").children.length===0);
  const post=["离职适应","脱产备考","在校"].includes(settings.employmentPhase); toggleBlock("lossSecondaryField",!post);
  // Changing work labels must never clear, zero or disable actual driving inputs.
  form.querySelectorAll('[name="m6.driveTotal"],[name="m6.driveMax"]').forEach(x=>x.disabled=false);
  const planned=radioValue("m7.planned")==="是"; toggleBlock("clarityField",planned); toggleBlock("satisfactionField",planned);
  if($("eventList").children.length===0&&!isPopulating) setRadio("m7.dropped","NA_s");
  const dropped=radioValue("m7.dropped")==="是"; toggleBlock("dropFields",dropped);
  const adjusted=radioValue("m7.adjusted")==="是"; toggleBlock("adjustFields",dropped&&adjusted);
  const patched=usesPatchProtocol(currentRecord),hasActivities=$("eventList").children.length>0;
  document.querySelectorAll(".patch-only").forEach(x=>{x.classList.toggle("hidden",!patched);x.querySelectorAll("input").forEach(y=>y.disabled=!patched);});
  document.querySelectorAll(".project-only").forEach(x=>x.classList.toggle("hidden",!usesProjectProtocol(currentRecord)));
  document.querySelectorAll(".scope-word").forEach(x=>x.textContent=usesProjectProtocol(currentRecord)?"项目":"科研");
  $("addEvent").textContent=usesProjectProtocol(currentRecord)?"＋ 添加学习／项目段":(patched?"＋ 添加学习／科研段":"＋ 添加学习段");
  $("activityScopeHelp").textContent=usesProjectProtocol(currentRecord)?"计划、可用时间与实际总时长按学习＋项目投入统计；同一段只记一次。项目选项可自行新增、改名或停用，具体任务写备注。":"原科目保留，新增科研类别。计划、可用时间与实际总时长都按学习＋科研统计；同一段只记一次。项目名写备注即可。";
  form.querySelectorAll('[name="m8.phoneRule"]').forEach(x=>{
    x.disabled=patched?(hasActivities?x.value==="NA_s":x.value!=="NA_s"):["NA_s","NA_u"].includes(x.value);
  });
  if(patched){
    if(!hasActivities)setRadio("m8.phoneRule","NA_s");
    else if(radioValue("m8.phoneRule")==="NA_s")setRadio("m8.phoneRule",null);
  }
  $("recordProtocolNote").textContent=patched?`本日协议 v${currentRecord.protocolVersion} · ${usesProjectProtocol(currentRecord)?"学习与自定义项目按同一口径记录。":"学习与科研；可在下方启用自定义项目。"}`:`本日原协议 v${currentRecord?.protocolVersion||"未知"}：默认保留原口径；若要从本日启用新增选项，可在下方切换。`;
  $("useNewProtocol").classList.toggle("hidden",usesProjectProtocol(currentRecord));
  const v12=usesV12(currentRecord);document.querySelectorAll(".v12-only").forEach(x=>{x.classList.toggle("hidden",!v12);x.querySelectorAll("input,select,textarea").forEach(y=>y.disabled=!v12);});
  const switchTarget=currentRecord?protocolForDate(currentRecord.date).version:null;
  $("useV12Protocol").classList.toggle("hidden",!currentRecord||currentRecord.protocolVersion===switchTarget||!usesProjectProtocol(currentRecord)||!(currentRecord.date>=V12_START_DATE));
  $("useV12Protocol").textContent=`本日启用协议 v${switchTarget}（保留原记录快照）`;
  if(v12)$("recordProtocolNote").textContent=`本日协议 v1.2（第二阶段启动·试运行）· M1—M8原题不变，新增7项见各模块“v1.2新增”。`;
  $("phoneRuleDescription").textContent=currentRecord?.m8?.phoneRuleText||settings.phoneRule;
  document.querySelectorAll(".anchor").forEach(x=>x.classList.toggle("hidden",!settings.showAnchors));
}

function makeNapRow(n={}){
  const div=document.createElement("div"); div.className="repeat-card nap-row";
  div.innerHTML=`<div class="repeat-grid"><select data-k="dayOffset"><option value="0">当天</option><option value="1">次日</option></select><input type="text" inputmode="numeric" maxlength="5" autocomplete="off" class="time-input" data-k="start" placeholder="开始 1300" aria-label="补充睡眠开始时间"><span class="sep">～</span><input type="text" inputmode="numeric" maxlength="5" autocomplete="off" class="time-input" data-k="end" placeholder="结束 1430" aria-label="补充睡眠结束时间"></div><div class="subrow"><input type="text" data-k="note" maxlength="30" placeholder="备注（可选）"><button type="button" class="small-btn danger-remove">删除此段</button></div>`;
  div.querySelector('[data-k="dayOffset"]').value=String(n.dayOffset??0); div.querySelector('[data-k="start"]').value=n.start||""; div.querySelector('[data-k="end"]').value=n.end||""; div.querySelector('[data-k="note"]').value=n.note||"";
  bindTimeInputs(div);
  div.querySelector(".danger-remove").onclick=()=>{ div.remove(); changedByRepeat("m2"); };
  return div;
}
function renderNaps(naps){ const list=$("napList"); list.innerHTML=""; naps.forEach(n=>list.appendChild(makeNapRow(n))); }
function readNaps(){ return [...$("napList").querySelectorAll(".nap-row")].map(d=>({dayOffset:Number(d.querySelector('[data-k="dayOffset"]').value),start:d.querySelector('[data-k="start"]').value||null,end:d.querySelector('[data-k="end"]').value||null,note:d.querySelector('[data-k="note"]').value.trim()||null})); }


function ensureProjectSettings(){
  if(!Array.isArray(settings.projects))settings.projects=[...ORIGINAL_SUBJECTS,...RESEARCH_SUBJECTS].map((name,i)=>({id:`builtin_${i}`,name,active:true,revision:1}));
  if(!Array.isArray(settings.projectChanges))settings.projectChanges=[];
}
function validProjectName(value,projects,exceptId=null){
  const name=String(value||"").trim();
  if(!name||name.length>40)throw new Error("项目名称请填写1～40字");
  if(projects.some(p=>p.id!==exceptId&&String(p.name).trim().toLocaleLowerCase()===name.toLocaleLowerCase()))throw new Error("已有同名项目，可修改或重新启用它");
  return name;
}
function editProjectSettings(source,action,id,value){
  const next=deepClone(source),at=nowIso();
  next.projectChanges??=[];
  let project=next.projects.find(p=>p.id===id),before=project?deepClone(project):null;
  if(action==="add"){
    project={id:uid("project"),name:validProjectName(value,next.projects),active:true,revision:1,createdAt:at,updatedAt:at};next.projects.push(project);
  }else{
    if(!project)throw new Error("未找到这个项目");
    if(action==="rename"){
      const name=validProjectName(value,next.projects,id);if(name===project.name)return next;
      project.name=name;project.revision=(Number(project.revision)||1)+1;
    }else if(action==="toggle")project.active=!project.active;
    else throw new Error("未知项目操作");
    project.updatedAt=at;
  }
  next.projectChanges.push({id:uid("project_change"),projectId:project.id,action,at,before,after:deepClone(project)});
  return next;
}
function renderProjectManager(){
  ensureProjectSettings();
  $("projectList").innerHTML=settings.projects.map(p=>`<div class="project-item" data-project-id="${esc(p.id)}" style="padding:9px 0;border-top:1px solid var(--line)"><input type="text" data-project-name maxlength="40" value="${esc(p.name)}" aria-label="项目名称" style="width:100%;margin-bottom:6px"><div class="row"><span class="hint grow">${p.active?"使用中":"已停用"}</span><button type="button" class="small-btn" data-project-action="rename">保存名称</button><button type="button" class="small-btn" data-project-action="toggle">${p.active?"停用":"重新启用"}</button></div></div>`).join("");
}
let projectsBusy=false;
async function saveProjectAction(action,id=null,value=null){
  if(projectsBusy)return;projectsBusy=true;
  try{
    ensureProjectSettings();
    const events=readEvents(),next=editProjectSettings(settings,action,id,value);
    await dbPut("settings",next);settings=next;
    renderProjectManager();renderEvents(events);applyBranchUI();
    if(action==="add")$("newProjectName").value="";
    toast(action==="add"?"项目已新增，可以选择了":"项目已保存，已有记录保持原名称");
  }catch(e){toast(e.message||"项目保存失败，请重试");}
  finally{projectsBusy=false;}
}
function eventProjectOptions(e={}){
  let options=[];
  if(usesProjectProtocol(currentRecord)){
    ensureProjectSettings();
    options=settings.projects.filter(p=>p.active).map(p=>({value:`project:${p.id}`,label:p.name,subject:p.name,projectId:p.id,projectNameRevision:p.revision||1}));
  }else{
    const names=[...ORIGINAL_SUBJECTS,...(usesPatchProtocol(currentRecord)?RESEARCH_SUBJECTS:[])];
    options=names.map(subject=>({value:subject,label:subject,subject}));
  }
  if(e.subject){
    options=options.filter(o=>!(o.subject===e.subject&&(o.projectId||null)===(e.projectId||null)));
    options.unshift({value:"__snapshot__",label:e.subject,subject:e.subject,projectId:e.projectId,projectNameRevision:e.projectNameRevision});
  }
  return options;
}

function makeEventRow(e={}){
  const div=document.createElement("div"); div.className="repeat-card event-row"; div._eventSnapshot=deepClone(e);
  div.innerHTML=`<div class="repeat-grid"><select class="subject" data-k="subject"><option value="">选择项目／科目</option>${eventProjectOptions(e).map(o=>`<option value="${esc(o.value)}" data-subject="${esc(o.subject)}" data-project-id="${esc(o.projectId||"")}" data-project-revision="${esc(o.projectNameRevision||"")}">${esc(o.label)}</option>`).join("")}</select><input type="text" inputmode="numeric" maxlength="5" autocomplete="off" class="time-input" data-k="start" placeholder="开始 0900" aria-label="学习段开始时间"><span class="sep">～</span><input type="text" inputmode="numeric" maxlength="5" autocomplete="off" class="time-input" data-k="end" placeholder="结束 1030" aria-label="学习段结束时间"></div><div class="subrow"><select data-k="dayOffset"><option value="0">当天开始</option><option value="1">次日开始</option></select><select data-k="source"><option value="番茄">来源：番茄</option><option value="无番茄">来源：无番茄</option></select></div><div class="subrow"><input type="text" data-k="note" maxlength="50" placeholder="备注（项目名／具体任务／中断，可选）"><button type="button" class="small-btn danger-remove">删除此段</button></div>`;
  const subjectControl=div.querySelector('[data-k="subject"]');
  subjectControl.value=e.subject?"__snapshot__":"";
  ["start","end","source","note"].forEach(k=>{ const x=div.querySelector(`[data-k="${k}"]`); if(x)x.value=e[k]||x.value||""; }); div.querySelector('[data-k="dayOffset"]').value=String(e.dayOffset??0);
  bindTimeInputs(div);
  div.querySelector(".danger-remove").onclick=()=>{ div.remove(); changedByRepeat("m4"); };
  return div;
}
function renderEvents(events){ const list=$("eventList"); list.innerHTML=""; events.forEach(e=>list.appendChild(makeEventRow(e))); }
function readEvents(){
  return [...$("eventList").querySelectorAll(".event-row")].map(row=>{
    const option=row.querySelector('[data-k="subject"]').selectedOptions[0];
    const e={...(row._eventSnapshot||{}),subject:option?.dataset.subject||null,dayOffset:Number(row.querySelector('[data-k="dayOffset"]').value),start:row.querySelector('[data-k="start"]').value||null,end:row.querySelector('[data-k="end"]').value||null,source:row.querySelector('[data-k="source"]').value||null,note:row.querySelector('[data-k="note"]').value.trim()||null};
    if(usesProjectProtocol(currentRecord)||e.projectId){e.projectId=option?.dataset.projectId||null;e.projectNameRevision=num(option?.dataset.projectRevision);}
    return e;
  });
}

function markModule(module){
  if(!currentRecord) return; const t=nowIso(); currentRecord.capture[module]??={}; currentRecord.capture[module].firstChangedAt??=t; currentRecord.capture[module].lastChangedAt=t; currentRecord.capture[module].changeCount=(currentRecord.capture[module].changeCount||0)+1;
}
function changedByRepeat(module){ if(isPopulating)return; markModule(module); applyBranchUI(); onDailyChanged(); }
function clearGeneratedText(){
  $("textOutput").textContent="";$("textPanelTitle").textContent="当前研究日协议文本";$("textPanel").classList.add("hidden");
}
function onDailyChanged(){
  if(isPopulating||importBusy||maintenanceBusy)return; dailyEditGeneration++;clearGeneratedText();dirty=true; currentRecord=readDailyForm();writeInputRecovery(currentRecord); updateDerivedUI(currentRecord); updateProgress(currentRecord); scheduleDraft();
}
function scheduleDraft(){
  clearTimeout(draftTimer); setSaveState("saving","正在保存草稿…");
  draftTimer=setTimeout(saveDraft,450);
}

function setSaveState(cls,text){ const el=$("saveState"); el.className=`save-state ${cls||""}`; el.textContent=text; }

function updateDerivedUI(r=readDailyForm()){
  const d=r.derived||computeDerived(r); $("mainSleepDuration").textContent=formatMinutes(d.mainSleepMinutes); $("napDuration").textContent=formatMinutes(d.napMinutes);
  $("studyTotal").textContent=formatMinutes(d.studyMinutes); $("studyEpisodes").textContent=String(d.studyEpisodes??0); $("studyLongest").textContent=formatMinutes(d.longestStudyMinutes);
  $("utilization").textContent=d.utilization===null?"—":`${(d.utilization*100).toFixed(1)}%`;
  $("studyBreakdown").textContent=usesProjectProtocol(r)?`${Object.entries(d.subjectMinutes||{}).map(([name,minutes])=>`${name} ${formatMinutes(minutes)}`).join("；")||"尚无项目记录"}。总投入不等于产出或收益。`:`其中科研 ${formatMinutes(d.researchMinutes||0)}；原四类 ${formatMinutes(d.originalCategoryMinutes||0)}。总投入不等于学习效果或产出。`;
  const threshold=Number(r.m8?.sleepThresholdHours??settings.sleepFloorHours),sf=$("sleepFloorDisplay");
  if(d.sleepFloor==="NA_u"){sf.innerHTML="<strong>NA_u</strong>：主睡眠时长无法确定";}
  else{sf.innerHTML=`主睡眠 <strong>${formatMinutes(d.mainSleepMinutes)}</strong> · ${d.sleepFloor?"达到":"未达到"} ${threshold}h 参考线（原编码 ${d.sleepFloor}）<br>补充睡眠 ${formatMinutes(d.napMinutes)}，不计入本项判断`; }
  const hidden=form.querySelector('[name="m8.sleepFloor"]'); if(hidden)hidden.value=d.sleepFloor;
  $("m3CapturedAt").textContent=r.m3?.capturedAt?formatDateTime(r.m3.capturedAt):"尚未记录";
}

function validateDaily(r){
  const errors=[],warnings=[]; const req=(v,label)=>{if(!present(v))errors.push(`${label}未填写`);}; const reqTime=(v,label)=>{req(v,label);if(present(v)&&timeToMinute(v)===null)errors.push(`${label}格式无效，请输入如0930或09:30`);};
  req(r.m1.workStatus,"M1 工作状态"); req(r.m1.special,"M1 特殊情境"); if(r.m1.special&&r.m1.special!=="无"&&!present(r.m1.specialSummary))errors.push("M1 特殊情境摘要未填写"); req(r.m1.sameDay,"M1 当天记录"); req(r.m1.burden,"M1 记录负担");
  req(r.m2.mainStatus,"M2 主睡眠记录状态"); if(r.m2.mainStatus==="记录"){ reqTime(r.m2.mainStart,"M2 主睡眠开始");reqTime(r.m2.mainEnd,"M2 主睡眠结束"); if(r.derived.mainSleepMinutes!==null&&(r.derived.mainSleepMinutes<60||r.derived.mainSleepMinutes>1440))errors.push("M2 主睡眠时段不合理，请检查开始日期"); }
  req(r.m2.quality,"M2 睡眠质量");req(r.m2.confidence,"M2 睡眠可信度");
  (r.m2.naps||[]).forEach((n,i)=>{reqTime(n.start,`M2 补充睡眠第${i+1}段开始`);reqTime(n.end,`M2 补充睡眠第${i+1}段结束`);const m=segmentMinutes(n);if(m!==null&&(m<1||m>720))warnings.push(`M2 补充睡眠第${i+1}段时长为${formatMinutes(m)}，请核对`);});
  req(r.m3.status,"M3 模块状态"); if(r.m3.status==="记录"){req(r.m3.kss,"M3 KSS");req(r.m3.recovery,"M3 恢复感");req(r.m3.vitality,"M3 主观活力");if(r.context.captureMode==="integrated_app"&&!r.m3.capturedAt)errors.push("M3 缺少实际记录时间");}
  req(r.m4.planStatus,"M4 计划状态");if(r.m4.planStatus==="有计划"&&!Number.isFinite(num(r.m4.planHours)))errors.push("M4 计划学习时间未填写");
  req(r.m4.firstAvailableStatus,"M4 第一次可学习时刻状态");if(r.m4.firstAvailableStatus==="时刻")reqTime(r.m4.firstAvailableTime,"M4 第一次可学习时刻");
  (r.m4.events||[]).forEach((e,i)=>{req(e.subject,`M4 学习段${i+1}科目`);reqTime(e.start,`M4 学习段${i+1}开始`);reqTime(e.end,`M4 学习段${i+1}结束`);const m=segmentMinutes(e);if(m!==null&&m<5)warnings.push(`M4 学习段${i+1}不足5分钟`);if(m!==null&&m>720)errors.push(`M4 学习段${i+1}超过12小时，请检查跨日`);});
  if(!(r.m4.events||[]).length){req(r.m4.noStudyReason,"M4 全天未学习原因");if(r.m4.noStudyReason==="其他"&&!present(r.m4.noStudyNote))errors.push("M4 全天未学习选“其他”时需写关键词");if(r.m3.status==="记录")errors.push("全天未学习时，M3应标记为NA_s（保留现值前请先确认协议口径）");}
  else if(["NA_s",null].includes(r.m3.status)) errors.push("已有学习事件，M3不能标记为NA_s");
  req(r.m4.availableHours,"M4 可学习时间");req(r.m4.lossPrimary,"M4 时间流失来源（首要）");if(r.m4.lossPrimary==="其他"&&!present(r.m4.lossPrimaryNote))errors.push("M4 首要来源选“其他”时需填写备注");req(r.m4.lossSecondary,"M4 时间流失来源（次要）");req(r.m4.efficiencyLimit,"M4 效率限制因素");req(r.m4.confidence,"M4 学习可信度");
  if(num(r.m4.availableHours)!==null&&r.derived.studyMinutes>num(r.m4.availableHours)*60+5)warnings.push("实际学习时长高于可学习时间估计，请核对分母或事件日志");
  const intervals=(r.m4.events||[]).map((e,i)=>({i,s:naiveMinute(e.dayOffset,e.start),m:segmentMinutes(e)})).filter(x=>x.s!==null&&x.m!==null).sort((a,b)=>a.s-b.s);for(let i=1;i<intervals.length;i++){if(intervals[i].s<intervals[i-1].s+intervals[i-1].m)warnings.push(`学习段${intervals[i-1].i+1}与${intervals[i].i+1}时间重叠`);}
  MOODS.forEach(k=>req(r.m5[k],`M5 ${MOOD_CN[k]}`));req(r.m5.mainEmotion,"M5 今日主要情绪");req(r.m5.reason,"M5 主要原因");req(r.m5.confidence,"M5 情绪可信度");
  if(r.m1.workStatus==="休息"&&(num(r.m6.driveTotal)>0||num(r.m6.driveMax)>0))warnings.push("工作状态为休息，但填写了实际驾驶。数值已保留；请核对本研究日的工作状态和驾驶，备班时长不计入驾驶。");
  if(r.m1.workStatus==="休息"&&present(r.m6.workload)&&r.m6.workload!=="NA_s")warnings.push("工作状态为休息，但工作负荷不是NA_s。原值已保留；有工作暴露请核对工作状态，无工作暴露才选NA_s。");
  req(r.m6.driveTotal,"M6 驾驶总时长");req(r.m6.driveMax,"M6 最长连续驾驶");req(r.m6.workload,"M6 工作负荷");if(num(r.m6.driveMax)>num(r.m6.driveTotal))errors.push("M6 最长连续驾驶不能大于驾驶总时长");if(["夜班","白班"].includes(r.m1.workStatus)&&r.m6.workload==="NA_s")errors.push("夜班/白班属于工作暴露，M6工作负荷必须填1～5");else if(r.m1.workStatus==="其他"&&r.m6.workload==="NA_s")warnings.push("工作状态为“其他”且工作负荷NA_s，请确认本日确实没有工作暴露");
  req(r.m7.planned,"M7 制定学习计划");if(r.m7.planned==="是"){req(r.m7.clarity,"M7 计划清晰度");req(r.m7.satisfaction,"M7 计划执行满意度");}req(r.m7.dropped,"M7 效率明显下降");if((r.m4.events||[]).length&&r.m7.dropped==="NA_s")errors.push("已有学习事件，M7效率下降不能填NA_s");if(r.m7.dropped==="是"){if(r.m7.dropTime!=="NA_u")reqTime(r.m7.dropTime,"M7 效率下降时间");req(r.m7.causeClarity,"M7 原因清楚度");req(r.m7.adjusted,"M7 主动调整");if(r.m7.adjusted==="是"){req(r.m7.strategy,"M7 调整策略");req(r.m7.reentered,"M7 重新进入学习");}}req(r.m7.obstacle,"M7 最大障碍");req(r.m7.confidence,"M7 元认知可信度");
  if(usesPatchProtocol(r)&&!(r.m4.events||[]).length&&r.m8.phoneRule!=="NA_s")errors.push("M8 当天无学习／科研时手机规则应为NA_s");
  if(usesPatchProtocol(r)&&(r.m4.events||[]).length&&r.m8.phoneRule==="NA_s")errors.push("M8 有学习／科研活动时请评价手机规则，记不清选NA_u");
  if(!usesPatchProtocol(r)&&(r.m4.events||[]).some(e=>RESEARCH_SUBJECTS.includes(e.subject)))errors.push("新增科研类别请用于协议v1.1.1的新记录，历史记录保留原口径");
  req(r.m8.phoneRule,"M8 手机规则达成");req(r.m8.sleepFloor,"M8 睡眠底线达成");req(r.m8.intention,"M8 执行意向");req(r.m8.extra,"M8 主动自我管理行为");
  if(usesV12(r)){req(r.m2.wakeMood,"M2 起床心情");req(r.m2.wakeEnergy,"M2 起床精力");req(r.m7.predictedProcrastination,"M7 晨间预测拖延程度");req(r.m4.procrastination,"M4 拖延程度");req(r.m5.currentConcern,"M5 今天心里挂着的事（没有写“无”）");req(r.m5.bedMood,"M5 睡前心情");req(r.m5.bedEnergy,"M5 睡前精力");if(r.m1.sameDay==="否"&&(present(r.m5.bedMood)&&r.m5.bedMood!=="NA_u"))warnings.push("次日补填时，睡前心情／精力已无法当时评定，按协议记 NA_u（原值已保留，请核对）");}
  if(r.m1.burden==="4"||r.m1.burden==="5")warnings.push("今日记录负担较高；周质检时纳入负担≥4比例");
  return {errors:[...new Set(errors)],warnings:[...new Set(warnings)]};
}

function completionScore(r){
  const checks=[r.m1.workStatus,r.m1.special,r.m1.sameDay,r.m1.burden,r.m2.mainStatus,r.m2.quality,r.m2.confidence,r.m3.status,r.m4.planStatus,r.m4.firstAvailableStatus,r.m4.availableHours,r.m4.lossPrimary,r.m4.lossSecondary,r.m4.efficiencyLimit,r.m4.confidence,...MOODS.map(k=>r.m5[k]),r.m5.mainEmotion,r.m5.reason,r.m5.confidence,r.m6.driveTotal,r.m6.driveMax,r.m6.workload,r.m7.planned,r.m7.dropped,r.m7.obstacle,r.m7.confidence,r.m8.phoneRule,r.m8.sleepFloor,r.m8.intention,r.m8.extra,...(usesV12(r)?V12_FIELDS.map(([m,k])=>r[m]?.[k]):[])];
  return Math.round(100*checks.filter(present).length/checks.length);
}
function updateProgress(r){ $("progressBar").style.width=`${completionScore(r)}%`; }

function showValidation(v){
  const box=$("validationBox"); if(!v.errors.length&&!v.warnings.length){box.className="validation";box.innerHTML="";return;}
  const isErr=v.errors.length; box.className=`validation show ${isErr?"error":"warning"}`;
  box.innerHTML=`<strong>${isErr?`有 ${v.errors.length} 项需要修正`:`有 ${v.warnings.length} 项提醒`}</strong>${isErr?`<ul>${v.errors.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}${v.warnings.length?`<div style="margin-top:8px"><strong>提醒：</strong></div><ul>${v.warnings.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}`;
  box.scrollIntoView({behavior:"smooth",block:"center"});
}

function toast(text){
  const el=$("toast"); el.textContent=text; el.classList.add("show"); clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove("show"),2200);
}
function askDialog(title,html,{ok="确定",cancel="取消",hideCancel=false}={}){
  return new Promise(resolve=>{
    const d=$("messageDialog"); $("dialogTitle").textContent=title; $("dialogContent").innerHTML=html; $("dialogOk").textContent=ok; $("dialogCancel").textContent=cancel; $("dialogCancel").classList.toggle("hidden",hideCancel);
    const done=v=>{d.close();$("dialogOk").onclick=null;$("dialogCancel").onclick=null;resolve(v);};
    $("dialogOk").onclick=()=>done(true);$("dialogCancel").onclick=()=>done(false);d.oncancel=e=>{e.preventDefault();done(false);};d.showModal();
  });
}





async function handleResearchDateChange(next){
  const previous=currentDate;if(!next){$("researchDate").value=v15Cal(previous);return;}if(next===previous)return;
  const [draft,final]=await Promise.all([dbGet("drafts",next),dbGet("daily",next)]);
  if(!draft&&!final&&previous&&dayDiff(next,previous)>0){
    const ok=await askDialog("开始新的研究日?",`<p>将从 <strong>${esc(previous)}</strong> 切换到 <strong>${esc(next)}</strong>。</p><p>只有已经完成下一次主睡眠、${esc(next)}确实是醒来日期时才确认。跨过00:00本身不构成新研究日。夜班前的预睡（即使≥3小时）、被叫班打断且不足3小时的睡眠，醒来都不算。</p><p>新编号优先沿最近本人确认的记录接续，仍须本人确认；不补造漏日，已有记录保留原编号。</p>`,{ok:"确认已醒来"});
    if(!ok){$("researchDate").value=previous;return;}
  }
  await loadDate(next,{remember:true});
}

function timeWithOffset(offset,time){
  if(!present(time))return asDisplay(time); const o=Number(offset||0); return `${o===1?"次日 ":o===-1?"前一日 ":""}${time}`;
}
function formatDailyText(r,sessions=[]){
  const L=[]; const line=(k,v)=>L.push(`${k}：${asDisplay(v)}`); const d=r.derived||computeDerived(r);
  const pendingDay=r.dayNumbering?.source!=="user_confirmed"?"（编号待确认）":"";
  L.push(`${r.date?v15Cal(r.date):"日期待填"}｜Day ${r.day??"待填写"}｜PLO${pendingDay}`);
  L.push(`PLO 每日记录 · 协议 v${r.protocolVersion||"未知"}（${r.context.phase}）`);L.push("═══════════════════════════");L.push("【M1 元数据】");line("日期",r.date?v15Cal(r.date):r.date);line("Day",r.day);line("工作状态",`${asDisplay(r.m1.workStatus)}${present(r.m1.workNote)?`，备注：${r.m1.workNote}`:""}`);line("特殊情境",r.m1.special);line("情境摘要",r.m1.specialSummary);line("当天记录",r.m1.sameDay);line("记录负担",r.m1.burden);if(usesV12(r))line("本次记录时间（自动）",r.updatedAt?formatDateTime(r.updatedAt):"（缺失）");
  if(usesPatchProtocol(r)){line("变更编号",r.changeId||CHANGE_ID);line("活动范围",usesProjectProtocol(r)?"学习＋自定义项目；总时长为投入，不代表产出或收益":"学习＋科研；总时长为投入，不代表产出");}
  L.push("","【M2 睡眠】"); if(r.m2.mainStatus==="记录")line("主睡眠",`${timeWithOffset(r.m2.mainStartOffset,r.m2.mainStart)}～${r.m2.mainEnd}`);else line("主睡眠","NA_u");line("睡眠备注",r.m2.note||"无");if(r.m2.naps.length)r.m2.naps.forEach((n,i)=>line(`补充睡眠${i+1}`,`${timeWithOffset(n.dayOffset,n.start)}～${n.end}${n.note?`，${n.note}`:""}`));else line("补充睡眠","无");line("睡眠质量",r.m2.quality);line("睡眠可信度",r.m2.confidence);if(usesV12(r)){line("起床心情",r.m2.wakeMood);line("起床精力",r.m2.wakeEnergy);line("起床项首次填写时间（自动）",r.capture?.m2?.firstChangedAt?formatDateTime(r.capture.m2.firstChangedAt):"（缺失）");}
  L.push("","【M3 学习前状态】");line("模块状态",r.m3.status);line("KSS困倦",r.m3.kss);line("恢复感",r.m3.recovery);line("主观活力",r.m3.vitality);line("实际记录时间",r.m3.capturedAt?formatDateTime(r.m3.capturedAt):"（缺失）");
  L.push("","【M4 学习行为】");line("计划学习时间",r.m4.planStatus==="有计划"?`${r.m4.planHours}小时`:"NA_s");line("第一次可学习时刻",r.m4.firstAvailableStatus==="时刻"?`${timeWithOffset(r.m4.firstAvailableOffset,r.m4.firstAvailableTime)}${present(r.m4.firstAvailableNote)?`，备注：${r.m4.firstAvailableNote}`:""}`:r.m4.firstAvailableStatus);L.push("学习事件日志：");if(r.m4.events.length)r.m4.events.forEach((e,i)=>L.push(`${i+1}. ${asDisplay(e.subject)}，${timeWithOffset(e.dayOffset,e.start)}～${e.end}${e.source==="无番茄"?"，无番茄":""}${e.note?`，备注：${e.note}`:""}`));else L.push("无");line("全天未学习原因",r.m4.noStudyReason);if(present(r.m4.noStudyNote)&&r.m4.noStudyNote!=="NA_s")line("未学习备注",r.m4.noStudyNote);line("可学习时间",`${asDisplay(r.m4.availableHours)}小时`);line("时间流失来源（首要）",`${asDisplay(r.m4.lossPrimary)}${present(r.m4.lossPrimaryNote)?`，备注：${r.m4.lossPrimaryNote}`:""}`);line("时间流失来源（次要）",`${asDisplay(r.m4.lossSecondary)}${present(r.m4.lossSecondaryNote)&&r.m4.lossSecondaryNote!=="NA_s"?`，备注：${r.m4.lossSecondaryNote}`:""}`);line("效率限制因素",r.m4.efficiencyLimit);if(usesV12(r))line("拖延程度",r.m4.procrastination);line("学习可信度",r.m4.confidence);
  L.push("","【M5 情绪】");MOODS.forEach(k=>line(MOOD_CN[k],r.m5[k]));line("今日主要情绪",r.m5.mainEmotion);line("主要原因",r.m5.reason);if(usesV12(r)){line("今天心里挂着的事",r.m5.currentConcern);line("睡前心情",r.m5.bedMood);line("睡前精力",r.m5.bedEnergy);}line("情绪可信度",r.m5.confidence);
  L.push("","【M6 工作驾驶负荷】");line("驾驶总时长",`${asDisplay(r.m6.driveTotal)}小时`);line("最长连续驾驶",`${asDisplay(r.m6.driveMax)}小时`);line("工作负荷",r.m6.workload);
  L.push("","【M7 元认知】");if(usesV12(r))line("晨间预测拖延程度（起床时填）",r.m7.predictedProcrastination);line("制定学习计划",r.m7.planned);line("计划清晰度",r.m7.clarity);line("效率明显下降",r.m7.dropped);line("大概什么时候",r.m7.dropTime);line("原因清楚度",r.m7.causeClarity);line("主动调整",r.m7.adjusted);line("调整策略",r.m7.strategy);line("重新进入学习",r.m7.reentered);line("最大障碍",r.m7.obstacle);line("计划执行满意度",r.m7.satisfaction);line("元认知可信度",r.m7.confidence);
  L.push("","【M8 自我管理】");line("手机规则达成",r.m8.phoneRule);line("睡眠底线达成",r.m8.sleepFloor);line("执行意向",r.m8.intention);line("主动自我管理行为",r.m8.extra);
  if(usesPatchProtocol(r)){
    line("手机规则文本",r.m8.phoneRuleText);line("主睡眠参考阈值h",r.m8.sleepThresholdHours);
    if(r.m8.phoneRuleNAReason)line("手机规则不适用原因",usesProjectProtocol(r)?"当天无学习／项目活动":"当天无学习／科研");
    if(r.m8.intentionNAReason)line("执行意向不适用原因","已制定，但触发条件未发生");
    if(usesProjectProtocol(r))Object.entries(d.subjectMinutes||{}).forEach(([name,minutes])=>line(`项目时长·${name}`,formatMinutes(minutes)));
    else{line("科研时长（自动）",formatMinutes(d.researchMinutes));line("原四类时长（自动）",formatMinutes(d.originalCategoryMinutes));}
  }
  L.push("","【认知测量每日数据】");if(sessions.length)sessions.sort((a,b)=>a.startedAt.localeCompare(b.startedAt)).forEach((s,i)=>line(`场次${i+1}`,`${formatDateTime(s.startedAt)}；KSS ${s.premeasure.kss}；恢复 ${s.premeasure.recovery}；活力 ${s.premeasure.vitality}；高频认识率 ${s.summary.hfRecognitionRate}%；低频认识率 ${s.summary.lfRecognitionRate}%；高频中位RT ${s.summary.hfMedianRt}ms；低频中位RT ${s.summary.lfMedianRt}ms`));else L.push("无");
  L.push("═══════════════════════════");L.push("编码：NA_s=条件不适用；NA_u=应该能答但记不清/不知道。");L.push("派生铁律：所有时长、次数、最长连续、利用率、启动延迟、完成率均由原始时间自动派生，不手填。");
  return L.join("\n");
}

async function makeText(){
  const record=dirty?readDailyForm():deepClone(currentRecord); const sessions=(await dbAll("cogSessions")).filter(s=>s.researchDate===currentDate); $("textPanelTitle").textContent=`${currentDate} 协议文本`;$("textOutput").textContent=formatDailyText(record,sessions); $("textPanel").classList.remove("hidden"); $("textPanel").scrollIntoView({behavior:"smooth"});
}
async function copyText(){
  const text=$("textOutput").textContent; if(!text)return;
  try{await navigator.clipboard.writeText(text);toast("协议文本已复制");}
  catch(e){const ta=document.createElement("textarea");ta.value=text;document.body.appendChild(ta);ta.select();document.execCommand("copy");ta.remove();toast("协议文本已复制");}
}

async function renderDailyHistory(){
  const [days,drafts]=await Promise.all([dbAll("daily"),dbAll("drafts")]); const by=new Map();days.forEach(x=>by.set(x.date,{final:x}));drafts.forEach(x=>by.set(x.date,{...(by.get(x.date)||{}),draft:x}));
  const rows=[...by.entries()].sort((a,b)=>b[0].localeCompare(a[0])); const box=$("dailyHistory");
  if(!rows.length){box.innerHTML='<div class="empty">暂无每日记录</div>';return;}
  box.innerHTML=rows.map(([date,x])=>{const r=x.draft||x.final;const corrected=(r.audit?.dateCorrections?.length?" · 日期已更正":"")+(r.audit?.inputRecoveries?.length?" · 输入恢复":"");return `<div class="history-item"><div class="history-main"><div class="history-title">${esc(v15Label(date))} · Day ${esc(r.day)}</div><div class="history-meta">${esc(r.m1?.workStatus||"未填")} · 完成度 ${completionScore(r)}% · ${esc(r.context?.employmentPhase||"")}${corrected}</div></div>${x.draft?'<span class="tag warn">草稿</span>':`<span class="tag ok">正式 v${x.final.revision}</span>`}<button class="small-btn load-day" data-date="${esc(date)}">打开</button></div>`;}).join("");
  box.querySelectorAll(".load-day").forEach(b=>b.onclick=async()=>{await loadDate(b.dataset.date,{remember:false});switchTab("daily");window.scrollTo({top:0,behavior:"smooth"});});
}

async function chooseInitialResearchDate(today){
  const {days,drafts}=await refreshConfirmedResearchDays();
  const recoveryDate=initialRecoveryDate(days,drafts);if(recoveryDate)return recoveryDate;
  const last=v15ValidKey(settings.lastResearchDate)?settings.lastResearchDate:null;
  // Restore the remembered draft. If a previously selected blank date had no
  // saved record, restore the most recent existing draft instead of discarding it.
  if(last&&drafts.some(row=>row.date===last))return last;
  if(!last||!days.some(row=>row.date===last)){
    const latestDraft=[...drafts].filter(row=>v15ValidKey(row.date)).sort((a,b)=>(b.updatedAt||b.createdAt||"").localeCompare(a.updatedAt||a.createdAt||""))[0];
    if(latestDraft)return latestDraft.date;
  }
  if(last)return last;
  const recent=[...days,...drafts].sort((a,b)=>(b.updatedAt||b.submittedAt||"").localeCompare(a.updatedAt||a.submittedAt||""))[0];
  const suggested=recent?.date||today;
  await askDialog("确认当前研究日",`<p>当前日历日期是 <strong>${esc(today)}</strong>，但研究日不会在00:00自动改变。</p><p>请选择最近一次主睡眠醒来的日期。以后重开先恢复本页；主睡眠醒来后可点击正文的“开始今日”入口。</p><input type="date" id="initialResearchDate" value="${esc(suggested)}">`,{hideCancel:true,ok:"确认研究日"});
  const chosen=$("initialResearchDate")?.value||suggested,next={...settings,lastResearchDate:chosen};
  if(!backupDate(chosen))throw new Error("当前研究日期无效，未切换研究日");
  try{await dbPut("settings",next);settings=next;}catch(e){console.error(e);storageWarning("本地写入未确认，当前输入仍须保留；重开后可能恢复上一次已保存的研究日。");}
  return chosen;
}

async function archiveDateCorrectionSnapshot(record,date,reason,at){
  if(!record)return;await dbPut("revisions",{id:uid("rev"),date,revision:record.revision||0,archivedAt:at,reason,snapshot:deepClone(record)});
}



async function saveWeek(){
  const weekEnd=$("weekEnd").value,screen=num($("weekScreen").value),ent=num($("weekEntertainment").value);if(!weekEnd||screen===null||ent===null){toast("请填写周结束日期和两个屏幕时间数值");return;}if(ent>screen){toast("娱乐/短视频时间不能大于总屏幕时间");return;}
  await dbPut("weekly",{weekEnd,screenHours:screen,entertainmentHours:ent,note:$("weekNote").value.trim()||null,savedAt:nowIso(),appVersion:APP_VERSION});toast("本周归档已保存");$("weekNote").value="";await renderWeekly();
}
async function renderWeekly(){const all=(await dbAll("weekly")).sort((a,b)=>b.weekEnd.localeCompare(a.weekEnd));$("weeklyHistory").innerHTML=all.length?all.map(x=>`<div class="history-item"><div class="history-main"><div class="history-title">截至 ${esc(x.weekEnd)}</div><div class="history-meta">屏幕 ${x.screenHours}h · 娱乐/短视频 ${x.entertainmentHours}h${x.note?` · ${esc(x.note)}`:""}</div></div></div>`).join(""):'<div class="empty">暂无周归档</div>';}
async function saveMilestone(){const date=$("milestoneDate").value,clock=normalizeClockTime($("milestoneClock").value),type=$("milestoneType").value,note=$("milestoneNote").value.trim();if(!date||!clock||!type){$("milestoneClock").classList.toggle("time-invalid",!!$("milestoneClock").value&&!clock);toast("请填写有效的事件日期、时间和类型");return;}$("milestoneClock").value=clock;const at=`${date}T${clock}`;await dbPut("milestones",{id:uid("event"),at:new Date(at).toISOString(),type,note:note||null,createdAt:nowIso()});$("milestoneNote").value="";toast("研究事件已登记");await renderMilestones();}
async function renderMilestones(){const all=(await dbAll("milestones")).sort((a,b)=>b.at.localeCompare(a.at));const box=$("milestoneHistory");box.innerHTML=all.length?all.map(x=>`<div class="history-item"><div class="history-main"><div class="history-title">${esc(x.type)} · ${esc(formatDateTime(x.at))}</div><div class="history-meta">${esc(x.note||"无备注")}</div></div><button class="icon-btn del-milestone" data-id="${esc(x.id)}">×</button></div>`).join(""):'<div class="empty">暂无关键事件</div>';box.querySelectorAll(".del-milestone").forEach(b=>b.onclick=async()=>{if(await askDialog("删除这条事件?","删除后不能从当前列表恢复。",{ok:"删除"})){await dbDelete("milestones",b.dataset.id);await renderMilestones();}});}

function switchTab(name){
  document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x.dataset.tab===name));document.querySelectorAll(".nav-btn").forEach(x=>x.classList.toggle("active",x.dataset.target===name));$("dateStrip").classList.toggle("hidden",name!=="daily");
  if(name==="archive"){renderDailyHistory();renderWeekly();renderMilestones();}if(name==="cog")renderCogHistory();
}

async function downloadBlob(blob,name){
  const u=URL.createObjectURL(blob);
  try{
    return await askDialog("保存备份文件",`<p>文件已生成。请点下面的文件链接，在Safari中选择下载；如显示文件预览，可用分享→存储到“文件”。</p><p><a id="backupDownloadLink" class="btn" style="display:block;text-align:center;text-decoration:none;overflow-wrap:anywhere" href="${esc(u)}" download="${esc(name)}">保存 ${esc(name)}</a></p><p>请在“文件”中确认文件已保存，再点“已确认保存”。取消或没有保存时，不会更新最近备份时间。</p>`,{ok:"已确认保存",cancel:"暂不确认"});
  }finally{setTimeout(()=>URL.revokeObjectURL(u),60000);}
}
async function collectBackup(){
  await waitForDraftSaves();
  const data=await new Promise((resolve,reject)=>{
    const tx=db.transaction(STORES,"readonly"),snapshot={};
    tx.onabort=()=>reject(tx.error||new Error("备份读取未完成"));tx.onerror=()=>reject(tx.error||new Error("备份读取失败"));
    tx.oncomplete=()=>resolve(snapshot);
    for(const s of STORES){const req=tx.objectStore(s).getAll();req.onsuccess=()=>snapshot[s]=req.result;}
  });
  return {ploBackupVersion:1,schemaVersion:SCHEMA_VERSION,appVersion:APP_VERSION,protocolVersion:PROTOCOL_VERSION,exportedAt:nowIso(),data};
}
async function markBackup(){const next={...settings,lastBackupAt:nowIso()};await dbPut("settings",next);settings=next;updateBackupHint();}
function updateBackupHint(){$("backupHint").textContent=settings.lastBackupAt?`最近备份：${formatDateTime(settings.lastBackupAt)}`:"尚无备份记录";}
async function exportJson(){
  if(dirty&&!(await saveDraft())){toast("最新草稿未保存，备份已停止；请先保留当前输入");return;}const backup=await collectBackup();const confirmed=await downloadBlob(new Blob([JSON.stringify(backup,null,2)],{type:"application/json;charset=utf-8"}),`PLO完整备份_${todayInZone()}.json`);if(confirmed){try{await markBackup();toast("已确认JSON备份保存");}catch(e){console.error(e);toast("文件已生成；备份时间未写入，请保留保存的文件");}}else toast("备份已生成，尚未确认保存");
}
function flattenDaily(r){
  const out={change_id:r.changeId||null,activity_scope:usesProjectProtocol(r)?"study_and_projects":(usesPatchProtocol(r)?"study_and_research":"legacy_study"),date:r.date,day:r.day,status:r.status,revision:r.revision,protocol_version:r.protocolVersion,app_version:r.appVersion,phase:r.context?.phase,employment_phase:r.context?.employmentPhase,capture_mode:r.context?.captureMode,timezone:r.context?.timezone,created_at:r.createdAt,submitted_at:r.submittedAt,updated_at:r.updatedAt};
  ["m1","m2","m3","m4","m5","m6","m7","m8","derived"].forEach(mod=>Object.entries(r[mod]||{}).forEach(([k,v])=>{if(!Array.isArray(v)&&!(v&&typeof v==="object"))out[`${mod}_${k}`]=v;}));
  Object.entries(r.derived?.subjectMinutes||{}).forEach(([k,v])=>out[`derived_subject_${k}_minutes`]=v);
  Object.entries(r.capture||{}).forEach(([k,v])=>{out[`capture_${k}_first_changed_at`]=v.firstChangedAt;out[`capture_${k}_last_changed_at`]=v.lastChangedAt;out[`capture_${k}_change_count`]=v.changeCount;});return out;
}
function unionHeaders(rows){const s=new Set();rows.forEach(r=>Object.keys(r).forEach(k=>s.add(k)));return [...s];}
function makeCsvFiles(data){
  const files={};const daily=data.daily.map(flattenDaily),allDays=[...data.daily,...data.drafts];files["daily.csv"]=rowsToCsv(unionHeaders(daily),daily);
  const sleeps=[];allDays.forEach(r=>{if(r.m2?.mainStatus==="记录")sleeps.push({date:r.date,day:r.day,segment_type:"main",segment_index:1,day_offset_start:r.m2.mainStartOffset,start:r.m2.mainStart,end:r.m2.mainEnd,note:r.m2.note,derived_minutes:r.derived?.mainSleepMinutes,record_status:r.status});(r.m2?.naps||[]).forEach((n,i)=>sleeps.push({date:r.date,day:r.day,segment_type:"supplemental",segment_index:i+1,day_offset_start:n.dayOffset,start:n.start,end:n.end,note:n.note,derived_minutes:segmentMinutes(n),record_status:r.status}));});files["sleep_segments.csv"]=rowsToCsv(unionHeaders(sleeps),sleeps);
  const events=[];allDays.forEach(r=>(r.m4?.events||[]).forEach((e,i)=>events.push({date:r.date,day:r.day,event_index:i+1,protocol_version:r.protocolVersion,change_id:r.changeId||null,category_group:usesProjectProtocol(r)?"user_project":(RESEARCH_SUBJECTS.includes(e.subject)?"research":(ORIGINAL_SUBJECTS.includes(e.subject)?"original_category":"other_recorded_value")),project_id:e.projectId||null,project_name_revision:e.projectNameRevision||null,subject:e.subject,day_offset_start:e.dayOffset,start:e.start,end:e.end,source:e.source,note:e.note,derived_minutes:segmentMinutes(e),record_status:r.status})));files["study_events.csv"]=rowsToCsv(unionHeaders(events),events);
  const sessions=data.cogSessions.map(s=>({session_id:s.id,research_date:s.researchDate,started_at:s.startedAt,finished_at:s.finishedAt,task_version:s.taskVersion,protocol_version:s.protocolVersion,phase:s.context?.phase,employment_phase:s.context?.employmentPhase,scoring_rule:s.scoringRule||null,kss:s.premeasure?.kss,recovery:s.premeasure?.recovery,vitality:s.premeasure?.vitality,premeasure_at:s.premeasure?.capturedAt,hf_recognition_rate:s.summary?.hfRecognitionRate,lf_recognition_rate:s.summary?.lfRecognitionRate,hf_median_rt_ms:s.summary?.hfMedianRt,lf_median_rt_ms:s.summary?.lfMedianRt,hf_cv:s.summary?.hfCv,lf_cv:s.summary?.lfCv,random_seed:s.randomSeed,resumed:s.resumed||false,legacy:s.legacy||false,user_agent:s.device?.userAgent,viewport:s.device?.viewport}));files["cog_sessions.csv"]=rowsToCsv(unionHeaders(sessions),sessions);
  const trials=[];data.cogSessions.forEach(s=>(s.trials||[]).forEach(t=>trials.push({session_id:s.id,research_date:s.researchDate,trial_id:t.id,trial_order:t.order,word_id:t.wordId,word:t.word,frequency_layer:t.layer,presentation_number:t.presentationNumber,is_repeated:t.isRepeated,response:t.answer,response_label:t.answer===1?"认识":"不认识",correctness:t.correctness,response_method:t.responseMethod,response_key:t.responseKey,rt_ms:t.rtMs,fixation_started_at:t.fixationStartedAt,word_shown_at:t.wordShownAt,response_at:t.responseAt,visibility_interrupted:t.visibilityInterrupted,hidden_ms:t.hiddenMs||0})));files["cog_trials.csv"]=rowsToCsv(unionHeaders(trials),trials);
  files["weekly.csv"]=rowsToCsv(unionHeaders(data.weekly),data.weekly);files["milestones.csv"]=rowsToCsv(unionHeaders(data.milestones),data.milestones);
  const revisionRows=data.revisions.map(x=>({revision_id:x.id,date:x.date,revision:x.revision,archived_at:x.archivedAt,reason:x.reason,snapshot_json:JSON.stringify(x.snapshot)}));files["revisions.csv"]=rowsToCsv(unionHeaders(revisionRows),revisionRows);
  files["protocol_change_1.1.1.txt"]=PREVIOUS_CHANGE_LOG_TEXT;
  files["protocol_change_1.1.2.txt"]=CHANGE_LOG_TEXT;files["protocol_change_1.2.txt"]=V12_CHANGE_LOG_TEXT;files["protocol_change_1.3.txt"]=V13_CHANGE_LOG_TEXT;
  const projectSettings=data.settings?.find(x=>x.key==="main")||{};
  const projects=projectSettings.projects||[],changes=(projectSettings.projectChanges||[]).map(x=>({id:x.id,project_id:x.projectId,action:x.action,at:x.at,before_json:JSON.stringify(x.before),after_json:JSON.stringify(x.after)}));
  files["projects.csv"]=rowsToCsv(unionHeaders(projects),projects);
  files["project_changes.csv"]=rowsToCsv(unionHeaders(changes),changes);
  files["README.txt"]=`PLO研究记录器 CSV 数据包\r\n导出时间：${new Date().toLocaleString()}\r\nAPP版本：${APP_VERSION}\r\n协议版本：${PROTOCOL_VERSION}\r\n\r\n注意：daily.csv只含正式每日记录；sleep_segments与study_events同时包含正式记录及当前草稿，并以record_status区分。逐题反应保存在cog_trials.csv。空白=缺失；NA_s=结构性不适用；NA_u=应该能答但记不清/不知道。`;
  return files;
}

const CRC_TABLE=(()=>{const a=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=(c&1)?0xedb88320^(c>>>1):c>>>1;a[n]=c>>>0;}return a;})();
function crc32(bytes){let c=0xffffffff;for(const b of bytes)c=CRC_TABLE[(c^b)&255]^(c>>>8);return(c^0xffffffff)>>>0;}
function concatBytes(parts){const len=parts.reduce((a,b)=>a+b.length,0),out=new Uint8Array(len);let o=0;parts.forEach(p=>{out.set(p,o);o+=p.length;});return out;}
function dosDateTime(d=new Date()){const time=(d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1);const date=((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate();return{time,date};}
function zipStore(files){
  const enc=new TextEncoder(),locals=[],centrals=[];let offset=0;const dt=dosDateTime();
  Object.entries(files).forEach(([name,text])=>{const n=enc.encode(name),data=enc.encode(text),crc=crc32(data);const lh=new Uint8Array(30+n.length),lv=new DataView(lh.buffer);lv.setUint32(0,0x04034b50,true);lv.setUint16(4,20,true);lv.setUint16(6,0x0800,true);lv.setUint16(8,0,true);lv.setUint16(10,dt.time,true);lv.setUint16(12,dt.date,true);lv.setUint32(14,crc,true);lv.setUint32(18,data.length,true);lv.setUint32(22,data.length,true);lv.setUint16(26,n.length,true);lv.setUint16(28,0,true);lh.set(n,30);locals.push(lh,data);
    const ch=new Uint8Array(46+n.length),cv=new DataView(ch.buffer);cv.setUint32(0,0x02014b50,true);cv.setUint16(4,20,true);cv.setUint16(6,20,true);cv.setUint16(8,0x0800,true);cv.setUint16(10,0,true);cv.setUint16(12,dt.time,true);cv.setUint16(14,dt.date,true);cv.setUint32(16,crc,true);cv.setUint32(20,data.length,true);cv.setUint32(24,data.length,true);cv.setUint16(28,n.length,true);cv.setUint16(30,0,true);cv.setUint16(32,0,true);cv.setUint16(34,0,true);cv.setUint16(36,0,true);cv.setUint32(38,0,true);cv.setUint32(42,offset,true);ch.set(n,46);centrals.push(ch);offset+=lh.length+data.length;});
  const central=concatBytes(centrals),eocd=new Uint8Array(22),ev=new DataView(eocd.buffer);ev.setUint32(0,0x06054b50,true);ev.setUint16(8,centrals.length,true);ev.setUint16(10,centrals.length,true);ev.setUint32(12,central.length,true);ev.setUint32(16,offset,true);return concatBytes([...locals,central,eocd]);
}
async function exportCsv(){if(dirty&&!(await saveDraft())){toast("最新草稿未保存，导出已停止；请先保留当前输入");return;}const backup=await collectBackup(),files=makeCsvFiles(backup.data),zip=zipStore(files);const confirmed=await downloadBlob(new Blob([zip],{type:"application/zip"}),`PLO_CSV数据包_${todayInZone()}.zip`);if(confirmed){try{await markBackup();toast("已确认CSV数据包保存");}catch(e){console.error(e);toast("文件已生成；备份时间未写入，请保留保存的文件");}}else toast("数据包已生成，尚未确认保存");}

const BACKUP_KEY_PATHS={daily:"date",drafts:"date",revisions:"id",cogSessions:"id",cogDrafts:"id",weekly:"weekEnd",milestones:"id",settings:"key"};
let importBusy=false;
function backupObject(x){return x!==null&&typeof x==="object"&&!Array.isArray(x);}
function backupDate(x){return typeof x==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x+"T00:00:00Z"))&&new Date(x+"T00:00:00Z").toISOString().slice(0,10)===x;}
function sameBackupValue(a,b){
  if(a===b)return true;
  if(a===null||b===null||typeof a!=="object"||typeof b!=="object"||Array.isArray(a)!==Array.isArray(b))return false;
  const ak=Object.keys(a).sort(),bk=Object.keys(b).sort();
  return ak.length===bk.length&&ak.every((k,i)=>k===bk[i]&&sameBackupValue(a[k],b[k]));
}
function validateBackupDocument(obj){
  if(!backupObject(obj)||obj.ploBackupVersion!==1||!backupObject(obj.data))throw new Error("不是有效的PLO完整JSON备份");
  if(!Number.isInteger(obj.schemaVersion)||obj.schemaVersion<1||obj.schemaVersion>SCHEMA_VERSION)throw new Error("不支持此备份的数据结构版本；请保留原文件，不要修改版本号后强行导入");
  function inspect(value,path){
    if(typeof value==="number"&&!Number.isFinite(value))throw new Error(`${path}含无效数值`);
    if(value&&typeof value==="object")for(const k of Object.keys(value)){
      if(["__proto__","prototype","constructor"].includes(k))throw new Error(`${path}含不支持的字段名`);
      inspect(value[k],`${path}.${k}`);
    }
  }
  inspect(obj,"备份");
  for(const name of Object.keys(obj.data))if(!STORES.includes(name))throw new Error(`含未知数据类别：${name}；本版不能保证完整导入`);
  const counts={};
  for(const s of STORES){
    const rows=obj.data[s];if(!Array.isArray(rows))throw new Error(`${s}缺失或不是记录列表；文件可能不完整`);
    counts[s]=rows.length;const seen=new Set();
    rows.forEach((r,i)=>{
      const label=`${s}第${i+1}条`,key=BACKUP_KEY_PATHS[s];
      if(!backupObject(r)||typeof r[key]!=="string"||!r[key].trim())throw new Error(`${label}缺少有效的${key}`);
      if(seen.has(r[key]))throw new Error(`${s}含重复的${key}：${r[key]}；请先核对原备份`);seen.add(r[key]);
      if(["daily","drafts","weekly"].includes(s)&&!(s==="weekly"?backupDate(r[key]):v15ValidKey(r[key])))throw new Error(`${label}的日期无效`);
      if(["daily","drafts"].includes(s)){
        for(const mod of ["m1","m2","m3","m4","m5","m6","m7","m8","context"])
          if(!backupObject(r[mod]))throw new Error(`${label}缺少有效的${mod}模块`);
        for(const mod of ["capture","derived"])
          if(r[mod]!==undefined&&!backupObject(r[mod]))throw new Error(`${label}的${mod}格式无效`);
        for(const [mod,k] of [["m2","naps"],["m4","events"]])if(r[mod]?.[k]!==undefined&&(!Array.isArray(r[mod][k])||r[mod][k].some(x=>!backupObject(x))))throw new Error(`${label}的${mod}.${k}格式无效`);
      }
      if(s==="revisions"&&(!v15ValidKey(r.date)||!backupObject(r.snapshot)))throw new Error(`${label}缺少有效的日期或历史快照`);
      if(["cogSessions","cogDrafts"].includes(s)){
        if(!v15ValidKey(r.researchDate))throw new Error(`${label}的研究日期无效`);
        if(r.trials!==undefined&&(!Array.isArray(r.trials)||r.trials.some(x=>!backupObject(x))))throw new Error(`${label}的逐题记录格式无效`);
        if(s==="cogDrafts"&&(!Array.isArray(r.trials)||typeof r.startedAt!=="string"))throw new Error(`${label}缺少待续场次资料`);
      }
      if(s==="milestones"&&(typeof r.at!=="string"||!Number.isFinite(Date.parse(r.at))))throw new Error(`${label}的事件时间无效`);
      if(s==="settings"){
        if(r.key!=="main"||rows.length!==1)throw new Error("备份应只有一份main主设置");
        if(r.day1Date!=null&&!backupDate(r.day1Date))throw new Error("主设置的Day1日期无效");
        if(r.lastResearchDate!=null&&!v15ValidKey(r.lastResearchDate))throw new Error("主设置的最近研究日期无效");
        if(r.timezone!==undefined){
          if(typeof r.timezone!=="string"||!r.timezone.trim())throw new Error("主设置的时区无效");
          try{if(r.timezone!=="local")new Intl.DateTimeFormat("zh-CN",{timeZone:r.timezone}).format(new Date());}catch(_){throw new Error("主设置的时区不受当前浏览器支持");}
        }
        if(r.projects!==undefined&&(!Array.isArray(r.projects)||r.projects.some(p=>!backupObject(p)||typeof p.id!=="string"||typeof p.name!=="string")))throw new Error("主设置的项目列表格式无效");
        if(r.projectChanges!==undefined&&!Array.isArray(r.projectChanges))throw new Error("主设置的项目变更列表格式无效");
      }
    });
  }
  return counts;
}
function settingsForBackup(incoming,previous){
  const next={...DEFAULT_SETTINGS,...incoming,
    projects:Array.isArray(incoming.projects)?incoming.projects:previous?.projects,
    projectChanges:Array.isArray(incoming.projectChanges)?incoming.projectChanges:previous?.projectChanges};
  if(!Array.isArray(next.projects))next.projects=[...ORIGINAL_SUBJECTS,...RESEARCH_SUBJECTS].map((name,i)=>({id:`builtin_${i}`,name,active:true,revision:1}));
  if(!Array.isArray(next.projectChanges))next.projectChanges=[];
  return next;
}
function commitValidatedBackup(obj){
  return new Promise((resolve,reject)=>{
    let tx,failure=null,nextSettings=null;
    const result=Object.fromEntries(STORES.map(s=>[s,{added:0,replaced:0,unchanged:0}]));let archived=0;
    const incomingRevisionIds=new Set(obj.data.revisions.map(r=>r.id));
    const abort=error=>{failure??=error;try{tx.abort();}catch(_){};};
    try{
      tx=db.transaction(STORES,"readwrite");
      tx.onabort=()=>reject(failure||tx.error||new Error("导入事务已取消"));
      tx.onerror=e=>abort(e.target?.error||tx.error||new Error("导入保存失败"));
      tx.oncomplete=()=>resolve({stores:result,archived,settings:nextSettings});
      for(const s of STORES){
        const store=tx.objectStore(s);
        for(const incoming of obj.data[s]){
          const request=store.get(incoming[BACKUP_KEY_PATHS[s]]);
          request.onsuccess=()=>{
            try{
              const old=request.result;
              const value=s==="settings"?settingsForBackup(incoming,old||settings):incoming;
              if(s==="settings")nextSettings=value;
              if(old!==undefined&&sameBackupValue(old,value)){result[s].unchanged++;return;}
              if(s==="daily"&&old!==undefined){
                let id;do{id=uid("rev");}while(incomingRevisionIds.has(id));
                tx.objectStore("revisions").add({id,date:incoming.date,revision:old.revision||0,archivedAt:nowIso(),reason:"导入备份前保留的本地版本",snapshot:old});archived++;
              }
              store.put(value);result[s][old===undefined?"added":"replaced"]++;
            }catch(e){abort(e);}
          };
        }
      }
    }catch(e){if(tx)abort(e);else reject(e);}
  });
}
async function importBackupFile(file){
  if(importBusy||maintenanceBusy||navigationBusy||pendingDraftSaves.size){toast("正在保存或处理备份，请稍候");return {status:"busy"};}
  if(dirty||cogRun||projectsBusy){await askDialog("请先完成当前记录", "<p>请等当前草稿保存完成、结束或暂停认知测量，再导入备份。当前输入没有被替换。</p>",{hideCancel:true});return {status:"blocked"};}
  importBusy=true;clearTimeout(draftTimer);
  const inertElements=[...document.body.children].filter(el=>!["SCRIPT","DIALOG"].includes(el.tagName)).map(el=>[el,el.inert]);
  inertElements.forEach(([el])=>el.inert=true);
  let committed=false;
  try{
    const obj=JSON.parse(await file.text()),counts=validateBackupDocument(obj);
    const labels={daily:"每日正式记录",drafts:"每日草稿",revisions:"修改历史",cogSessions:"认知场次",cogDrafts:"待续认知场次",weekly:"周归档",milestones:"研究事件",settings:"设置"};
    const rows=STORES.map(s=>`<li>${labels[s]}：${counts[s]}条</li>`).join("");
    const ok=await askDialog("合并导入备份?",`<p>已检查完整文件。导出时间：${esc(formatDateTime(obj.exportedAt))}</p><ul>${rows}</ul><p>同日期正式记录内容不同：先保留本地版本到修改历史，再替换；内容相同则跳过。其他同键草稿、认知场次、修改历史、周归档、研究事件及主设置将按备份替换；不同键的现有记录保留。</p><p>请先保留旧端与原JSON备份，并关闭其他打开的记录器页面。取消不写入；保存失败则整份撤回。</p>`,{ok:"按上述规则合并",cancel:"取消"});
    if(!ok)return {status:"cancelled"};
    const beforeImportRecovery=readInputRecovery();
    const result=await commitValidatedBackup(obj);committed=true;
    if(beforeImportRecovery&&[...obj.data.daily,...obj.data.drafts].some(row=>row.date===beforeImportRecovery.record.date))acknowledgeInputRecovery(beforeImportRecovery.record.date,beforeImportRecovery.token);
    if(result.settings)settings=result.settings;
    try{
      applySettingsUI();await loadDate(currentDate);await Promise.all([renderDailyHistory(),renderCogHistory(),renderWeekly(),renderMilestones()]);
      toast(`备份已完整合并导入；保留旧正式版本${result.archived}条`);
    }catch(e){console.error(e);await askDialog("备份已导入，显示刷新未完成","<p>数据已完整保存。请关闭并重新打开同一入口核对，不必重复导入。</p>",{hideCancel:true});return {status:"committed-refresh-failed",result};}
    return {status:"committed",result};
  }catch(e){
    console.error(e);
    await askDialog(committed?"备份已导入，显示刷新未完成":"导入未完成",`<p>${esc(e.message||String(e))}</p><p>${committed?"数据已提交，请重开同一入口核对。":"本次没有提交任何导入内容，原有本地数据保持不变。"}</p>`,{hideCancel:true});
    return {status:committed?"committed-refresh-failed":"failed",error:e.message||String(e)};
  }finally{inertElements.forEach(([el,wasInert])=>el.inert=wasInert);importBusy=false;}
}

function applySettingsUI(){
  renderProjectManager();
  $("setDay1").value=settings.day1Date;$("setPhase").value=settings.phase;$("setEmployment").value=settings.employmentPhase;$("setTimezone").value=settings.timezone;$("setAnchors").checked=settings.showAnchors;$("setCogResults").checked=settings.showCogResults;updateBackupHint();document.querySelectorAll(".anchor").forEach(x=>x.classList.toggle("hidden",!settings.showAnchors));
  $("versionInfo").innerHTML=`APP版本：${APP_VERSION}<br>数据结构：${SCHEMA_VERSION}<br>每日协议：v${PROTOCOL_VERSION}<br>认知任务：v${COG_TASK_VERSION}<br>记录仅保存在本入口的本机数据库，不上传服务器。`;
}


async function clearAllData(){
  if(importBusy||maintenanceBusy||navigationBusy||projectsBusy||cogRun){toast("请先完成当前操作");return false;}
  const recent=settings.lastBackupAt&&(Date.now()-new Date(settings.lastBackupAt).getTime()<7*86400000);
  const ok=await askDialog("清空全部PLO数据?",`<p>${recent?"检测到7天内的备份。":"未检测到7天内备份，强烈建议先导出完整JSON。"}</p><p>清空后本入口的每日记录、认知逐题数据、归档、修改历史及即时恢复副本都会删除。</p>`,{ok:"继续"});
  if(!ok)return false;if(prompt("请输入：永久清空")!=="永久清空"){toast("已取消清空");return false;}
  const restore=beginMaintenanceUI();let committed=false;
  try{
    await waitForDraftSaves();const beforeClearRecovery=readInputRecovery(),next={...DEFAULT_SETTINGS};
    await atomicStores(STORES,(tx,done)=>{for(const name of STORES)tx.objectStore(name).clear();tx.objectStore("settings").put(next);done(true);});
    committed=true;if(beforeClearRecovery)acknowledgeInputRecovery(beforeClearRecovery.record.date,beforeClearRecovery.token);
    settings=next;dirty=false;applySettingsUI();await loadDate(todayInZone());
    await Promise.all([renderDailyHistory(),renderCogHistory(),renderWeekly(),renderMilestones()]);toast("本入口数据已清空");return true;
  }catch(error){console.error(error);storageWarning(committed?"数据已清空，页面刷新未完成。请重开核对。":"清空未提交，原有资料与恢复副本保留。");return committed;}
  finally{restore();}
}

function median(a){if(!a.length)return null;const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2;}
function cv(a){if(a.length<2)return null;const mean=a.reduce((x,y)=>x+y,0)/a.length;if(!mean)return null;const sd=Math.sqrt(a.reduce((x,y)=>x+(y-mean)**2,0)/a.length);return sd/mean;}
function mulberry32(a){return function(){let t=a+=0x6d2b79f5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
function shuffled(arr,rng){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function checkedCog(name){return document.querySelector(`[name="${CSS.escape(name)}"]:checked`)?.value||null;}
function resetCogPremeasure(){document.querySelectorAll('[name^="cog."]').forEach(x=>x.checked=false);}

async function prepareCogSession(){
  const researchDate=$("cogDate").value,kss=checkedCog("cog.kss"),recovery=checkedCog("cog.recovery"),vitality=checkedCog("cog.vitality");
  if(!researchDate||!kss||!recovery||!vitality){toast("请先填写研究日、KSS、恢复感和活力");return;}
  const drafts=await dbAll("cogDrafts"),same=drafts.find(x=>x.researchDate===researchDate);
  if(same){const resume=await askDialog("发现未完成的认知测量",`<p>该场次已完成 ${same.trials.filter(t=>t.answer!==null).length}/40 题。</p><p>继续时，当前未完成试次会重新呈现，并标记该场次曾中断。</p>`,{ok:"继续场次",cancel:"放弃并新建"});if(resume){resumeCog(same);return;}await dbDelete("cogDrafts",same.id);}
  const seed=crypto.getRandomValues(new Uint32Array(1))[0],rng=mulberry32(seed);const old=await dbAll("cogSessions"),counts=new Map();old.forEach(s=>(s.trials||[]).forEach(t=>counts.set(t.wordId,(counts.get(t.wordId)||0)+1)));
  const hf=shuffled(WORDS.hf,rng).slice(0,20).map(w=>({word:w,layer:"hf"})),lf=shuffled(WORDS.lf,rng).slice(0,20).map(w=>({word:w,layer:"lf"}));
  const trials=shuffled([...hf,...lf],rng).map((t,i)=>{const wordId=`${t.layer}:${t.word}`,n=(counts.get(wordId)||0)+1;return{id:uid("trial"),order:i+1,wordId,word:t.word,layer:t.layer,presentationNumber:n,isRepeated:n>1,answer:null,correctness:null,responseMethod:null,responseKey:null,rtMs:null,fixationStartedAt:null,wordShownAt:null,responseAt:null,visibilityInterrupted:false,hiddenMs:0};});
  const session={id:uid("cog"),schemaVersion:SCHEMA_VERSION,taskVersion:COG_TASK_VERSION,protocolVersion:PROTOCOL_VERSION,researchDate,randomSeed:seed,scoringRule:"self_report_recognition_no_ground_truth",startedAt:nowIso(),finishedAt:null,premeasure:{kss:Number(kss),recovery:Number(recovery),vitality:Number(vitality),capturedAt:nowIso(),source:"cog_pre_session"},context:{phase:settings.phase,employmentPhase:settings.employmentPhase,captureMode:"integrated_app",timezone:settings.timezone},device:{userAgent:navigator.userAgent,viewport:`${innerWidth}x${innerHeight}`,pixelRatio:devicePixelRatio||1},trials,resumed:false,summary:null};
  await dbPut("cogDrafts",session);resumeCog(session);
}
function resumeCog(session){cogRun=deepClone(session);cogRun.resumed=cogRun.resumed||cogRun.trials.some(t=>t.answer!==null);$("cogOverlay").classList.add("show");document.body.style.overflow="hidden";showCogFix();}
function activeCogTrial(){return cogRun?.trials.find(t=>t.answer===null)||null;}
async function persistCogDraft(){if(cogRun)await dbPut("cogDrafts",deepClone(cogRun));}
function showCogFix(){
  const t=activeCogTrial();if(!t){finishCog();return;}t.fixationStartedAt=nowIso();const done=cogRun.trials.filter(x=>x.answer!==null).length;$("cogCard").innerHTML=`<div class="cog-title">PLO 认知测量</div><div class="cog-note">请保持页面在前台</div><div class="cog-fix">+</div><div class="cog-progress">${done+1} / 40</div><button class="cog-abort" id="abortCog">暂停并保存场次</button>`;$("abortCog").onclick=pauseCog;clearTimeout(cogFixTimer);cogFixTimer=setTimeout(showCogWord,450);
}
function showCogWord(){
  const t=activeCogTrial();if(!t)return;t.wordShownAt=nowIso();t._perfStart=performance.now();const done=cogRun.trials.filter(x=>x.answer!==null).length;$("cogCard").innerHTML=`<div class="cog-title">&nbsp;</div><div class="cog-word">${esc(t.word)}</div><div class="cog-answers"><button class="cog-no" id="cogNo">不认识</button><button class="cog-yes" id="cogYes">认识</button></div><div class="cog-progress">${done+1} / 40</div><button class="cog-abort" id="abortCog">暂停并保存场次</button>`;$("cogNo").onclick=()=>answerCog(0,"button","不认识");$("cogYes").onclick=()=>answerCog(1,"button","认识");$("abortCog").onclick=pauseCog;
}
async function answerCog(answer,method="button",key=null){
  const t=activeCogTrial();if(!t||t.answer!==null)return;t.rtMs=Math.round(performance.now()-t._perfStart);delete t._perfStart;t.answer=answer;t.correctness=null;t.responseMethod=method;t.responseKey=key;t.responseAt=nowIso();await persistCogDraft();showCogFix();
}
async function pauseCog(){clearTimeout(cogFixTimer);if(cogRun){cogRun.resumed=true;await persistCogDraft();}$("cogOverlay").classList.remove("show");document.body.style.overflow="";cogRun=null;toast("未完成场次已保存，可稍后继续");await renderCogResume();}
function cogSummary(trials){
  const by=layer=>trials.filter(t=>t.layer===layer),rate=a=>100*a.filter(t=>t.answer===1).length/a.length,rts=a=>a.map(t=>t.rtMs).filter(Number.isFinite);const hf=by("hf"),lf=by("lf");
  return{hfRecognitionRate:+rate(hf).toFixed(1),lfRecognitionRate:+rate(lf).toFixed(1),hfMedianRt:Math.round(median(rts(hf))),lfMedianRt:Math.round(median(rts(lf))),hfCv:+cv(rts(hf)).toFixed(3),lfCv:+cv(rts(lf)).toFixed(3)};
}
async function finishCog(){
  clearTimeout(cogFixTimer);
  const proposed=deepClone(cogRun);proposed.finishedAt=nowIso();proposed.summary=cogSummary(proposed.trials);
  try{
    await atomicStores(["cogSessions","cogDrafts"],(tx,done)=>{
      tx.objectStore("cogSessions").put(proposed);tx.objectStore("cogDrafts").delete(proposed.id);done(true);
    });
  }catch(error){
    console.error(error);
    $("cogCard").innerHTML=`<div class="cog-title" style="font-size:18px;color:#eceff1">答案保留，保存尚未确认</div><p style="line-height:1.6">本次答案仍在当前页面。${esc(error.message||"本机数据库保存失败")} 请先保留页面，再重试保存。</p><button class="btn" id="retryCogSave" type="button" style="width:100%;margin:12px 0">重试保存</button><button class="btn outline" id="leaveCogSave" type="button" style="width:100%">保存为草稿并返回</button>`;
    $("retryCogSave").onclick=finishCog;
    $("leaveCogSave").onclick=async()=>{try{await pauseCog();}catch(e){console.error(e);toast("草稿还未确认保存，请保留当前页面");}};
    return false;
  }
  cogRun=proposed;const s=cogRun;$("cogCard").innerHTML=`<div class="cog-title" style="font-size:18px;color:#eceff1">测量完成</div>${settings.showCogResults?`<table style="margin-top:18px"><tr><th>描述性指标</th><th>本次</th></tr><tr><td>高频认识率</td><td>${s.summary.hfRecognitionRate}%</td></tr><tr><td>低频认识率</td><td>${s.summary.lfRecognitionRate}%</td></tr><tr><td>高频中位RT</td><td>${s.summary.hfMedianRt} ms</td></tr><tr><td>低频中位RT</td><td>${s.summary.lfMedianRt} ms</td></tr></table>`:`<div class="cog-note" style="margin:22px 0">本版本默认不提供即时成绩比较，避免反馈影响后续测量。</div>`}<button class="big-btn" id="closeCog" style="display:block;width:100%;margin-top:22px;padding:15px;border:0;border-radius:12px;background:#80cbc4;color:#263238;font-weight:700">返回记录器</button>`;$("closeCog").onclick=async()=>{$("cogOverlay").classList.remove("show");document.body.style.overflow="";cogRun=null;resetCogPremeasure();await renderCogHistory();toast("认知逐题数据已保存");};
}
function onVisibility(){if(!cogRun)return;const t=activeCogTrial();if(!t||!t.wordShownAt)return;if(document.hidden){t.visibilityInterrupted=true;t._hiddenStart=performance.now();}else if(t._hiddenStart){t.hiddenMs=(t.hiddenMs||0)+Math.round(performance.now()-t._hiddenStart);delete t._hiddenStart;}}
function onCogKey(e){const t=activeCogTrial();if(!cogRun||!t||!Number.isFinite(t._perfStart))return;if(e.key==="f"||e.key==="F"||e.key==="ArrowRight")answerCog(1,"keyboard",e.key);if(e.key==="j"||e.key==="J"||e.key==="ArrowLeft")answerCog(0,"keyboard",e.key);}
async function renderCogResume(){const drafts=(await dbAll("cogDrafts")).sort((a,b)=>b.startedAt.localeCompare(a.startedAt)),box=$("cogResumeNotice");if(!drafts.length){box.classList.add("hidden");box.innerHTML="";return;}const d=drafts[0],n=d.trials.filter(t=>t.answer!==null).length;box.classList.remove("hidden");box.innerHTML=`有未完成场次：${esc(d.researchDate)}，已答 ${n}/40。开始时可选择继续。`;}
async function renderCogHistory(){
  await renderCogResume();const all=(await dbAll("cogSessions")).sort((a,b)=>(b.startedAt||"").localeCompare(a.startedAt||"")),box=$("cogHistory");if(!all.length){box.innerHTML='<div class="empty">暂无认知测量</div>';return;}box.innerHTML=all.slice(0,50).map(s=>`<div class="history-item"><div class="history-main"><div class="history-title">${esc(s.researchDate)} · ${esc(formatLocalTime(s.startedAt))}</div><div class="history-meta">${s.legacy?"旧版汇总，无逐题数据":`40题 · 高频认识率 ${s.summary?.hfRecognitionRate}% · 低频认识率 ${s.summary?.lfRecognitionRate}%`}</div></div><span class="tag ${s.legacy?"warn":"ok"}">${s.legacy?"legacy":s.taskVersion}</span></div>`).join("");
}

function migrateOldDay(date,obj){
  const s=obj.m1?obj:(obj.state||obj),r=blankDaily(date);r.status="final";r.revision=1;r.createdAt=s.savedAt||nowIso();r.updatedAt=s.savedAt||nowIso();r.submittedAt=s.savedAt||nowIso();r.context.captureMode="legacy_app_v1.1";r.protocolVersion="1.1";delete r.changeId;r.m8={};r.legacy=true;
  Object.assign(r.m1,{workStatus:s.m1?.work,workNote:s.m1?.work_note,special:s.m1?.special,specialSummary:s.m1?.special_note,sameDay:s.m1?.ontime,burden:s.m1?.burden});Object.assign(r.m2,{mainStatus:s.m2?.main_start&&s.m2?.main_end?"记录":"NA_u",mainStart:s.m2?.main_start,mainEnd:s.m2?.main_end,mainStartOffset:(s.m2?.main_start>s.m2?.main_end?-1:0),naps:(s.m2?.naps||[]).map(n=>({dayOffset:0,start:n[0],end:n[1],note:null})),quality:s.m2?.quality,confidence:s.m2?.conf});Object.assign(r.m3,{status:s.m3?.kss?"记录":null,kss:s.m3?.kss,recovery:s.m3?.recovery,vitality:s.m3?.vitality});Object.assign(r.m4,{planStatus:s.m4?.plan?"有计划":"NA_s",planHours:num(s.m4?.plan),firstAvailableStatus:s.m4?.first_time?"时刻":null,firstAvailableTime:s.m4?.first_time,firstAvailableOffset:0,firstAvailableNote:s.m4?.first_note,events:(s.m4?.events||[]).map(e=>({subject:e.sub,dayOffset:0,start:e.start,end:e.end,source:"番茄",note:null})),noStudyReason:s.m4?.nostudy,availableHours:num(s.m4?.available),lossPrimary:s.m4?.loss1,lossPrimaryNote:s.m4?.loss1_note,lossSecondary:s.m4?.loss2,lossSecondaryNote:s.m4?.loss2_note,efficiencyLimit:s.m4?.limit,confidence:s.m4?.conf});MOODS.forEach(k=>r.m5[k]=s.m5?.[k]);Object.assign(r.m5,{mainEmotion:s.m5?.emotion,reason:s.m5?.reason,confidence:s.m5?.conf});Object.assign(r.m6,{driveTotal:num(s.m6?.drive_total),driveMax:num(s.m6?.drive_max),workload:s.m6?.load});Object.assign(r.m7,{planned:s.m7?.planned,clarity:s.m7?.clarity,dropped:s.m7?.dropped,dropTime:s.m7?.time,causeClarity:s.m7?.cause,adjusted:s.m7?.adjust,strategy:s.m7?.strategy,reentered:s.m7?.reenter,obstacle:s.m7?.obstacle,satisfaction:s.m7?.satisfaction,confidence:s.m7?.conf});Object.assign(r.m8,{phoneRule:s.m8?.phone,sleepFloor:s.m8?.sleep,intention:s.m8?.intention,extra:s.m8?.extra});return normalizeBranches(r);
}
async function migrateLegacy(){
  let dailyCount=0,cogCount=0;try{const old=JSON.parse(localStorage.getItem("plo_days")||"{}");for(const [date,obj] of Object.entries(old)){if(!await dbGet("daily",date)){await dbPut("daily",migrateOldDay(date,obj));dailyCount++;}}}catch(e){console.warn(e);}try{const old=JSON.parse(localStorage.getItem("plo_cog")||"[]");for(const x of old){const id=`legacy_cog_${x.ts}`;if(await dbGet("cogSessions",id))continue;await dbPut("cogSessions",{id,legacy:true,schemaVersion:1,taskVersion:"legacy-1",protocolVersion:"1.1",researchDate:(()=>{const d=new Date(x.ts);return `${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`;})(),startedAt:new Date(x.ts).toISOString(),finishedAt:new Date(x.ts).toISOString(),premeasure:{kss:x.kss,recovery:x.rec,vitality:x.vit,capturedAt:new Date(x.ts).toISOString()},trials:[],summary:{hfRecognitionRate:x.hf_acc,lfRecognitionRate:x.lf_acc,hfMedianRt:x.hf_rt,lfMedianRt:x.lf_rt,hfCv:x.hf_cv,lfCv:x.lf_cv},context:{captureMode:"legacy_cog_html"}});cogCount++;}}catch(e){console.warn(e);}await Promise.all([renderDailyHistory(),renderCogHistory()]);toast(`迁移完成：每日${dailyCount}条，认知${cogCount}场`);
}

async function runSelfTest(){
  const results=[];const check=(name,ok,detail="")=>results.push({name,ok,detail});
  try{const key=`__selftest_${Date.now()}`;await dbPut("settings",{key,value:"ok"});const back=await dbGet("settings",key);await dbDelete("settings",key);check("本地数据库写入/读取/删除",back?.value==="ok");}catch(e){check("本地数据库写入/读取/删除",false,e.message);}
  try{check("手输时间标准化",normalizeClockTime("930")==="09:30"&&normalizeClockTime("2330")==="23:30"&&normalizeClockTime("24:00")===null);check("跨午夜时长",segmentMinutes({dayOffset:0,start:"2330",end:"0030"})===60);check("主睡眠跨日",(()=>{const r=blankDaily("2026-09-01");r.m2={mainStatus:"记录",mainStartOffset:-1,mainStart:"2330",mainEnd:"0920",naps:[]};r.m4={events:[]};return computeDerived(r).mainSleepMinutes===590;})());}catch(e){check("时间派生",false,e.message);}
  try{const z=zipStore({"自检.txt":"PLO"});check("CSV压缩包生成",z[0]===0x50&&z[1]===0x4b&&z.length>100);}catch(e){check("CSV压缩包生成",false,e.message);}
  check("认知词库",WORDS.hf.length>=20&&WORDS.lf.length>=20,`高频${WORDS.hf.length}，低频${WORDS.lf.length}`);
  const passed=results.every(x=>x.ok);await askDialog(passed?"本机自检通过":"本机自检发现问题",`<div>${results.map(x=>`<div style="padding:7px 0;border-bottom:1px solid #eee"><strong style="color:${x.ok?"#147d64":"#b82f48"}">${x.ok?"✓":"×"}</strong> ${esc(x.name)}${x.detail?`<div style="color:#657087;margin-left:18px">${esc(x.detail)}</div>`:""}</div>`).join("")}</div>`,{hideCancel:true,ok:"知道了"});
}

function bindEvents(){
  bindTimeInputs(document);
  document.querySelectorAll(".nav-btn").forEach(b=>b.onclick=()=>switchTab(b.dataset.target));
  $("startTodayResearchDay").onclick=startTodayResearchDay;
  window.addEventListener("focus",refreshResearchDayEntry);
  setInterval(refreshResearchDayEntry,60000);
  $("researchDate").onchange=e=>handleResearchDateChange(e.target.value);$("confirmDayNumber").onclick=confirmDayNumber;$("saveDay").onclick=formalSave;$("makeText").onclick=makeText;$("copyText").onclick=copyText;
  $("addNap").onclick=()=>{$("napList").appendChild(makeNapRow());changedByRepeat("m2");};$("addEvent").onclick=()=>{$("eventList").appendChild(makeEventRow());changedByRepeat("m4");};
  $("firstAvailableNow").onclick=()=>{const d=new Date();setControl("m4.firstAvailableTime",`${pad2(d.getHours())}:${pad2(d.getMinutes())}`);markModule("m4");onDailyChanged();};
  form.addEventListener("input",e=>{if(isPopulating||e.target.closest("#projectManager"))return;const mod=e.target.closest("[data-module]")?.dataset.module;if(mod)markModule(mod);applyBranchUI();onDailyChanged();});
  $("noExtraAction").onclick=()=>{setControl("m8.extra","无");markModule("m8");onDailyChanged();};
  $("useNewProtocol").onclick=upgradeCurrentProtocol;$("useV12Protocol").onclick=upgradeToV12;
  $("wakeCardToggle").onclick=()=>{const on=!document.body.classList.contains("wake-card");document.body.classList.toggle("wake-card",on);document.querySelectorAll("#dailyForm > details.section").forEach(d=>{if(d.dataset.module==="m2")d.open=true;});$("wakeCardToggle").textContent=on?"显示全部模块":"起床卡：只看起床项";if(on)document.querySelector('[data-module="m2"]')?.scrollIntoView({behavior:"smooth",block:"start"});};
  $("manageProjects").onclick=()=>{$("projectManager").open=true;$("projectManager").scrollIntoView({block:"nearest",behavior:"smooth"});};
  $("addProject").onclick=()=>saveProjectAction("add",null,$("newProjectName").value);
  $("projectList").onclick=e=>{const button=e.target.closest("[data-project-action]");if(!button)return;const row=button.closest(".project-item");saveProjectAction(button.dataset.projectAction,row.dataset.projectId,row.querySelector("[data-project-name]").value);};
  $("projectManager").addEventListener("keydown",e=>{if(e.key!=="Enter"||e.target.tagName!=="INPUT")return;e.preventDefault();if(e.target.id==="newProjectName")$("addProject").click();else e.target.closest(".project-item").querySelector('[data-project-action="rename"]').click();});
  $("copyChangeLog").onclick=async()=>{
    try{await navigator.clipboard.writeText(V151_CHANGE_LOG_TEXT);}
    catch(e){const ta=document.createElement("textarea");ta.value=V151_CHANGE_LOG_TEXT;document.body.appendChild(ta);ta.select();document.execCommand("copy");ta.remove();}
    toast("本次变更说明已复制");
  };
  $("startCog").onclick=prepareCogSession;$("correctResearchDate").onclick=correctResearchDate;$("saveWeek").onclick=saveWeek;$("saveMilestone").onclick=saveMilestone;
  $("exportJson").onclick=exportJson;$("exportCsv").onclick=exportCsv;$("importJson").onchange=e=>{const f=e.target.files[0];if(f)importBackupFile(f);e.target.value="";};$("saveSettings").onclick=saveSettings;$("runSelfTest").onclick=runSelfTest;$("migrateLegacy").onclick=migrateLegacy;$("clearAll").onclick=clearAllData;
  document.addEventListener("visibilitychange",()=>{if(document.hidden)flushDailyBeforeHide();else refreshResearchDayEntry();onVisibility();});window.addEventListener("pagehide",flushDailyBeforeHide);document.addEventListener("keydown",onCogKey);window.addEventListener("beforeunload",e=>{if(dirty){e.preventDefault();e.returnValue="";}});
}



function configurePhoneEntry(){
  const help=$("connectionHelp"),entry=$("pwaEntryStatus"),offline=$("pwaOfflineStatus"),persistence=$("persistenceStatus");
  const standalone=window.matchMedia?.("(display-mode: standalone)").matches||navigator.standalone===true;
  entry.textContent=standalone?"主屏幕入口 · 记录留在本机":"先添加到主屏幕，再从PLO图标开始填写。Safari与图标内的数据不共享；若已在这里填写，先导出JSON，再到图标内导入。";
  $("dailyBackupJson").onclick=()=>exportJson().catch(error=>{console.error(error);toast("备份尚未生成，请保留当前输入");});
  const updatePersistence=async(request=false)=>{
    try{
      if(!navigator.storage?.persisted){persistence.textContent="系统未提供保留状态查询；请每天导出完整JSON。";return;}
      let durable=await navigator.storage.persisted();
      if(request&&!durable&&navigator.storage.persist)durable=await navigator.storage.persist();
      persistence.textContent=durable?"系统已授予持久存储；仍需每天导出JSON备份。":"系统尚未授予持久存储；记录仍在本机，请每天导出JSON备份。";
    }catch(error){console.error(error);persistence.textContent="保留申请未获确认；请每天导出完整JSON。";}
  };
  $("requestPersistence").onclick=()=>updatePersistence(true);updatePersistence();
  if(!window.isSecureContext||location.protocol==="file:"||!("serviceWorker" in navigator)){
    help.textContent=offline.textContent="离线文件未准备：此入口不支持安装离线程序。请使用固定的安全网页地址。";return;
  }
  const check=worker=>new Promise((resolve,reject)=>{
    if(!worker){reject(new Error("离线程序尚未启用"));return;}
    const channel=new MessageChannel(),timer=setTimeout(()=>{channel.port1.close();reject(new Error("离线文件检查未完成"));},6000);
    channel.port1.onmessage=e=>{clearTimeout(timer);channel.port1.close();e.data?.ready?resolve(e.data):reject(new Error("离线文件尚不完整"));};
    worker.postMessage({type:"VERIFY_OFFLINE"},[channel.port2]);
  });
  const refresh=async reg=>{
    if(!reg){help.textContent=offline.textContent="当前环境未启用离线程序；联网时可记录，请保留JSON备份。";return;}
    if(reg.waiting)$("pwaUpdateNotice").classList.remove("hidden");
    try{
      const cached=await check(reg.active),controller=navigator.serviceWorker.controller;
      if(!controller){help.textContent=offline.textContent="离线文件已缓存；当前页尚未受控。请先保存，联网关闭后从PLO图标重开，再确认离线状态。";return;}
      const controlled=await check(controller);
      if(controlled.cache!==cached.cache||controlled.version!==APP_VERSION){help.textContent=offline.textContent="本入口仍使用另一版程序；请先保存备份，再联网关闭并重开。";return;}
      help.textContent=offline.textContent="本入口离线文件已备好；仍请每天导出完整JSON。";
    }
    catch(error){help.textContent=offline.textContent="离线文件尚未确认；请保持联网，稍后重开本入口。";}
  };
  navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"}).then(reg=>{
    if(!reg){refresh(null);return;}
    refresh(reg);
    reg.addEventListener("updatefound",()=>{
      const installing=reg.installing;
      installing?.addEventListener("statechange",()=>{if(installing.state==="installed"||installing.state==="activated")refresh(reg);});
    });
    navigator.serviceWorker.ready.then(()=>refresh(reg)).catch(()=>{});
  }).catch(error=>{console.error(error);help.textContent=offline.textContent="离线准备未成功；联网时可继续记录，请保留完整JSON。";});
}

function flushDailyBeforeHide(){
  if(importBusy||maintenanceBusy||!dirty||!db||!currentRecord)return;
  clearTimeout(draftTimer);
  saveDraft().catch(error=>console.error("切后台保存草稿失败",error));
}

// Emergency text remains available without database reads.
function preserveVisibleInput(){
  const box=$("rescueText");
  if(!currentRecord||!currentDate){box.value="当前页面尚未载入研究记录，没有可生成的表单。请使用独立手填模板，原手机资料继续保留。";}
  else{
    try{
      const record=readDailyForm();
      let text=formatDailyText(record,[]);
      text=text.replace(/【认知测量每日数据】\n无/,"【认知测量每日数据】\n此保全文字未查询认知场次；不能据此判断完成或保存情况。");
      box.value="【故障时保全的当前输入】不是保存成功证明，也不是完整JSON备份。请复制后另存。\n"+text;
    }catch(error){
      const fields=[...form.querySelectorAll("[name]")].filter(el=>el.type!=="radio"||el.checked).map(el=>[el.name,el.type==="checkbox"?el.checked:el.value]);
      box.value="【本页原始输入保全；不是已保存证明】\n"+JSON.stringify({date:currentDate,fields},null,2);
    }
  }
  box.hidden=false;box.focus();box.select();
  box.scrollIntoView({block:"center"});
}
$("rescueInput").onclick=preserveVisibleInput;

// Optional work-period extension 1.0.0. Core protocol and existing fields stay intact.
const WORK_PERIODS_VERSION="1.0.0";
const WORK_PERIOD_TYPES=["备班（本单位）","备班（外单位）","上班"];
let workPeriodRows=[],workPeriodsTouched=false,workPeriodsUnsupported=false;
function workPeriodInterval(row){
  if(!backupDate(row.startDate)||!backupDate(row.endDate))return null;
  const start=normalizeClockTime(row.start),end=normalizeClockTime(row.end);
  if(!start||!end)return null;
  const from=Date.parse(`${row.startDate}T${start}:00+08:00`),to=Date.parse(`${row.endDate}T${end}:00+08:00`);
  if(!Number.isFinite(from)||!Number.isFinite(to)||to<=from)return null;
  return {from,to,minutes:(to-from)/60000};
}
function workPeriodIssues(rows){
  const errors=[],warnings=[];
  rows.forEach((row,i)=>{
    if(!WORK_PERIOD_TYPES.includes(row.type))errors.push(`工作时段${i+1}需选择类型`);
    if(!workPeriodInterval(row))errors.push(`工作时段${i+1}起止尚不完整或结束不晚于开始；跨午夜请改结束日期`);
    const interval=workPeriodInterval(row);if(interval&&interval.minutes>2880)warnings.push(`工作时段${i+1}超过48小时，请核对原始日期与时间`);
  });
  for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
    const a=workPeriodInterval(rows[i]),b=workPeriodInterval(rows[j]);
    if(a&&b&&Math.max(a.from,b.from)<Math.min(a.to,b.to))warnings.push(`工作时段${i+1}与${j+1}重叠；各段时长不能直接相加当总工时`);
  }
  return {errors,warnings};
}
function refreshWorkPeriodSummary(){
  const box=$("workPeriodSummary");if(!box)return;
  const issue=workPeriodIssues(workPeriodRows);
  const durations=workPeriodRows.map((row,i)=>{const interval=workPeriodInterval(row);return `第${i+1}段：${interval?formatMinutes(interval.minutes):"起止待补"}`;});
  box.textContent=workPeriodsUnsupported?"此记录的工作时段扩展版本较新，已保留原值；当前版本不编辑它。":
    [...durations,...issue.warnings,workPeriodRows.length?"时段记录与驾驶时长分开；未完成行也可先存草稿。":"选填；不用此项不会新增评分或改变既有记录。"].join("；");
}
function renderWorkPeriods(){
  const list=$("workPeriodList");if(!list)return;list.replaceChildren();
  $("addWorkPeriod").disabled=workPeriodsUnsupported;
  for(const row of workPeriodRows){
    const card=document.createElement("div");card.className="repeat-card";
    const types=document.createElement("select");types.setAttribute("aria-label","工作时段类型");
    types.append(new Option("请选择工作时段类型",""));WORK_PERIOD_TYPES.forEach(type=>types.append(new Option(type,type)));
    types.value=row.type||"";types.disabled=workPeriodsUnsupported;
    const updateType=()=>{row.type=types.value;workPeriodsTouched=true;refreshWorkPeriodSummary();};types.oninput=updateType;types.onchange=updateType;
    card.append(types);
    for(const [label,dateKey,timeKey] of [["开始","startDate","start"],["结束","endDate","end"]]){
      const grid=document.createElement("div");grid.style.cssText="display:grid;grid-template-columns:minmax(0,1fr) minmax(75px,.6fr);gap:7px;margin-top:8px";
      const date=document.createElement("input");date.type="date";date.value=row[dateKey]||"";date.setAttribute("aria-label",`工作时段${label}日期`);
      const time=document.createElement("input");time.type="text";time.inputMode="numeric";time.maxLength=5;time.className="time-input";time.placeholder=`${label} 2330`;time.value=row[timeKey]||"";time.setAttribute("aria-label",`工作时段${label}时刻`);
      for(const [control,key] of [[date,dateKey],[time,timeKey]]){
        control.style.cssText="min-width:0;width:100%;min-height:44px;font-size:16px";control.disabled=workPeriodsUnsupported;
        const update=()=>{row[key]=control.value;workPeriodsTouched=true;refreshWorkPeriodSummary();};
        control.addEventListener("input",update);control.addEventListener("change",update);
      }
      grid.append(date,time);card.append(grid);
    }
    const remove=document.createElement("button");remove.type="button";remove.className="small-btn";remove.style.marginTop="8px";remove.textContent="移除此时段";remove.disabled=workPeriodsUnsupported;
    remove.onclick=()=>{workPeriodRows=workPeriodRows.filter(item=>item!==row);workPeriodsTouched=true;renderWorkPeriods();onDailyChanged();};
    card.append(remove);list.append(card);bindTimeInputs(card);
  }
  refreshWorkPeriodSummary();
}
function loadWorkPeriods(record){
  const ext=record.extensions?.workPeriods;
  workPeriodsUnsupported=!!ext&&(ext.version!==WORK_PERIODS_VERSION||(ext.timezone&&ext.timezone!=="Asia/Shanghai"));
  workPeriodRows=Array.isArray(ext?.segments)?deepClone(ext.segments):[];
  workPeriodsTouched=false;renderWorkPeriods();
  $("workPeriodModule").open=!!ext;
}
$("addWorkPeriod").onclick=()=>{
  if(!currentRecord||workPeriodsUnsupported||importBusy||maintenanceBusy)return;
  workPeriodRows.push(v15NewWorkRow());
  workPeriodsTouched=true;$("workPeriodModule").open=true;renderWorkPeriods();onDailyChanged();
};
const workPeriodsReadBase=readDailyForm;
readDailyForm=function(){
  const record=workPeriodsReadBase();
  if(!workPeriodsUnsupported&&(workPeriodsTouched||record.extensions?.workPeriods)){
    const previous=record.extensions?.workPeriods;
    const metadata=previous?{...previous}:{version:WORK_PERIODS_VERSION,changeId:"PLO-EXT-20261019-work-periods",firstRecordedAt:nowIso(),timezone:"Asia/Shanghai"};
    record.extensions={...(record.extensions||{}),workPeriods:{...metadata,segments:deepClone(workPeriodRows)}};
  }
  return record;
};
const workPeriodsPopulateBase=populateDaily;
populateDaily=function(record){workPeriodsPopulateBase(record);loadWorkPeriods(record);};
const workPeriodsValidateBase=validateDaily;
validateDaily=function(record){
  const checked=workPeriodsValidateBase(record),ext=record.extensions?.workPeriods;
  if(ext?.version===WORK_PERIODS_VERSION&&(!ext.timezone||ext.timezone==="Asia/Shanghai")){const issue=workPeriodIssues(ext.segments||[]);checked.errors.push(...issue.errors);checked.warnings.push(...issue.warnings);}
  return checked;
};
const workPeriodsTextBase=formatDailyText;
formatDailyText=function(record,sessions=[]){
  const original=workPeriodsTextBase(record,sessions),ext=record.extensions?.workPeriods;
  if(!ext)return original;
  const lines=["【工作时段｜可选扩展 v"+ext.version+"】"];
  if(ext.version!==WORK_PERIODS_VERSION||(ext.timezone&&ext.timezone!=="Asia/Shanghai"))lines.push("扩展版本或时区尚不支持解释，原始内容保留在完整JSON中。");
  else if(!ext.segments?.length)lines.push("本模块已启用，目前未保留时段；不据此推断全天无工作。");
  else ext.segments.forEach((row,i)=>{const interval=workPeriodInterval(row);lines.push(`${i+1}. ${row.type||"类型待填"}｜${row.startDate||"日期待填"} ${row.start||"时刻待填"}～${row.endDate||"日期待填"} ${row.end||"时刻待填"}｜${interval?formatMinutes(interval.minutes):"时长待整理"}`);});
  lines.push("原始时段保留；重叠不相加作总工时，备班不等于驾驶。");
  return original.replace("【认知测量每日数据】",lines.join("\n")+"\n\n【认知测量每日数据】");
};
const workPeriodsCsvBase=makeCsvFiles;
makeCsvFiles=function(data){
  const files=workPeriodsCsvBase(data),rows=[];
  for(const record of [...(data.daily||[]),...(data.drafts||[])]){
    const ext=record.extensions?.workPeriods;if(ext?.version!==WORK_PERIODS_VERSION)continue;
    for(const row of ext.segments||[]){const interval=(!ext.timezone||ext.timezone==="Asia/Shanghai")?workPeriodInterval(row):null;rows.push({research_date:record.date,day:record.day,record_status:record.status,extension_version:ext.version,timezone:ext.timezone||"Asia/Shanghai",id:row.id,type:row.type,start_date:row.startDate,start_time:row.start,end_date:row.endDate,end_time:row.end,duration_minutes:interval?.minutes??null});}
  }
  files["work_periods.csv"]=rowsToCsv(["research_date","day","record_status","extension_version","timezone","id","type","start_date","start_time","end_date","end_time","duration_minutes"],rows);
  files["README.txt"]=(files["README.txt"]||"")+"\n可选工作时段扩展1.0.0：work_periods.csv保留类型、原始起止日期与时刻、记录状态及单段派生分钟。时区为Asia/Shanghai；重叠时段不能直接相加作总工时，备班不等同驾驶。旧记录未记录此扩展，不补造。\n";
  return files;
};

// Prevent a second tap from answering the next, not-yet-presented trial while saving.
let cogResponseSaving=false;
const cogAnswerWithoutGuard=answerCog;
function showCogSaveUnconfirmed(error){
  clearTimeout(cogFixTimer);
  $("cogCard").innerHTML='<div class="cog-title">答案保留，保存尚未确认</div><p style="line-height:1.6">本次答案仍在当前页面，请勿重复答题。可以重试保存；若连接已经中断，请先长按下方原始答案文字复制保留。</p><div id="cogSaveError" class="cog-note"></div><button id="retryCogDraft" type="button" class="btn" style="width:100%;margin:10px 0">重试保存本次答案</button><textarea id="cogRawRescue" readonly rows="8" style="width:100%;user-select:text;-webkit-user-select:text" aria-label="本次原始答案"></textarea>';
  $("cogSaveError").textContent=error?.message||"没有取得本机保存确认";
  $("cogRawRescue").value=JSON.stringify(cogRun,null,2);
  $("retryCogDraft").onclick=async()=>{
    if(cogResponseSaving)return;cogResponseSaving=true;
    try{await persistCogDraft();showCogFix();}
    catch(e){showCogSaveUnconfirmed(e);}
    finally{cogResponseSaving=false;}
  };
}
answerCog=async function(answer,method="button",key=null){
  const trial=activeCogTrial();
  if(cogResponseSaving||!trial||trial.answer!==null||!Number.isFinite(trial._perfStart))return;
  cogResponseSaving=true;
  for(const id of ["cogYes","cogNo","abortCog"])if($(id))$(id).disabled=true;
  try{await cogAnswerWithoutGuard(answer,method,key);}
  catch(error){console.error(error);showCogSaveUnconfirmed(error);}
  finally{cogResponseSaving=false;}
};

// ---- Protocol v1.3 (第二阶段正式记录; PLO-CHG-20261130-01) ----
const V13_PROJECT_KEEP=["个人研究","投资","探索世界","其他"];
const V13_PAUSED=/M3|手机规则|执行意向/;
const V13_PAUSE_TEXT="本阶段暂停（PLO-CHG-20261130-01）";
const v13BaseEnsureProjects=ensureProjectSettings;
ensureProjectSettings=function(){
  v13BaseEnsureProjects();
  if(settings.projectsV13Migrated)return;
  const at=nowIso(),reason="PLO-CHG-20261130-01 活动分类改为四类";
  const log=(p,action,before)=>settings.projectChanges.push({id:uid("project_change"),projectId:p.id,action,at,before,after:deepClone(p),reason});
  for(const p of settings.projects){
    const keep=V13_PROJECT_KEEP.includes(String(p.name).trim());
    if(keep!==!!p.active){const before=deepClone(p);p.active=keep;p.updatedAt=at;log(p,"toggle",before);}
  }
  for(const name of V13_PROJECT_KEEP)if(!settings.projects.some(p=>String(p.name).trim()===name)){
    const p={id:uid("project"),name,active:true,revision:1,createdAt:at,updatedAt:at};settings.projects.push(p);log(p,"add",null);
  }
  const rank=p=>{const i=V13_PROJECT_KEEP.indexOf(String(p.name).trim());return i<0?99:i;};
  settings.projects.sort((a,b)=>rank(a)-rank(b));
  settings.projectsV13Migrated=at;
};
const v13BaseBlank=blankDaily;
blankDaily=function(date){
  const r=v13BaseBlank(date);
  if(usesV13(r)){r.context={...r.context,phase:"第二阶段 正式记录"};r.m8.extra="无";}
  return r;
};
const v13BaseNormalize=normalizeBranches;
normalizeBranches=function(r){
  const out=v13BaseNormalize(r)||r;
  if(!usesV13(out)){if(out.m7&&out.m7.predictedAt==null)delete out.m7.predictedAt;if(out.m6&&out.m6.autoFilled==null)delete out.m6.autoFilled;}
  return out;
};
const v13BaseScore=completionScore;
completionScore=function(r){
  if(!usesV13(r))return v13BaseScore(r);
  const x=deepClone(r);x.m3={...x.m3,status:x.m3?.status||"暂停"};x.m8={...x.m8,phoneRule:x.m8?.phoneRule||"暂停",intention:x.m8?.intention||"暂停"};
  return v13BaseScore(x);
};
const v13BaseValidate=validateDaily;
validateDaily=function(r){
  const c=v13BaseValidate(r);
  if(!usesV13(r))return c;
  c.errors=c.errors.filter(e=>!V13_PAUSED.test(e));c.warnings=c.warnings.filter(e=>!V13_PAUSED.test(e));
  const segs=r.extensions?.workPeriods?.segments||[];
  if(["夜班","白班"].includes(r.m1.workStatus)&&!segs.some(s=>s.type==="上班"))c.errors.push("M1 夜班／白班：请在“工作时段”里添加上班时间");
  if(/备班/.test(`${r.m1.workNote||""}${r.m1.specialSummary||""}`)&&!segs.some(s=>String(s.type||"").startsWith("备班")))c.warnings.push("M1 提到了备班：请在“工作时段”里添加备班时间");
  if(r.m4.noStudyReason==="有机会未启动"&&!(r.m4.events||[]).length&&r.m4.procrastination==="NA_s")c.errors.push("M4 有机会未启动时，拖延程度请按感受选 1—5");
  return c;
};
const v13BaseText=formatDailyText;
formatDailyText=function(r,sessions=[]){
  let t=v13BaseText(r,sessions);
  if(!usesV13(r))return t;
  const wp=t.match(/【工作时段｜可选扩展[^\n]*】\n[\s\S]*?\n\n(?=【认知测量每日数据】)/);
  if(wp){t=t.replace(wp[0],"");t=t.replace("\n\n【M2 睡眠】",`\n\n${wp[0].replace("｜可选扩展 v","｜v").trimEnd()}\n\n【M2 睡眠】`);}
  t=t.replace(/【M3 学习前状态】\n[\s\S]*?\n\n【M4/,`【M3 学习前状态】\n${V13_PAUSE_TEXT}\n\n【M4`);
  t=t.replace(/^手机规则达成：.*$/m,`手机规则达成：${V13_PAUSE_TEXT}`).replace(/^执行意向：.*$/m,`执行意向：${V13_PAUSE_TEXT}`)
     .replace(/^手机规则文本：.*\n/m,"").replace(/^手机规则不适用原因：.*\n/m,"").replace(/^执行意向不适用原因：.*\n/m,"");
  t=t.replace("【认知测量每日数据】\n无",`【认知测量每日数据】\n${V13_PAUSE_TEXT}；做了仍照常记录`);
  if(present(r.m6?.autoFilled))t=t.replace(/^(工作负荷：.*)$/m,"$1\n（驾驶与工作负荷为休息日自动预填，可改）");
  if(present(r.m7?.predictedAt))t=t.replace(/^(晨间预测拖延程度（起床时填）：.*)$/m,`$1\n晨间预测填写时间（自动）：${formatDateTime(r.m7.predictedAt)}`);
  return t;
};
function v13SetWake(on){
  document.body.classList.toggle("wake-card",on);
  $("wakeCardToggle").textContent=on?"显示全部模块":"起床卡：只看起床项";
  if(on){const m2=document.querySelector('#dailyForm > details[data-module="m2"]');if(m2)m2.open=true;window.scrollTo({top:0});}
}
function v13AutoWake(){
  const r=currentRecord,age=r?Date.now()-Date.parse(r.createdAt):Infinity;
  v13SetWake(!!(r&&usesV13(r)&&r.status==="draft"&&!present(r.m2?.wakeMood)&&!present(r.m7?.predictedProcrastination)&&age>=0&&age<4*3600e3));
}
const v13BasePopulate=populateDaily;
populateDaily=function(r){v13BasePopulate(r);v13AutoWake();};
const v13BaseBranch=applyBranchUI;
applyBranchUI=function(){
  v13BaseBranch();
  const v13=usesV13(currentRecord);
  document.querySelector('#dailyForm > details[data-module="m3"]')?.classList.toggle("hidden",v13);
  for(const n of ["m8.phoneRule","m8.intention"])form.querySelector(`[name="${n}"]`)?.closest(".field")?.classList.toggle("hidden",v13);
  document.querySelectorAll(".v13-only").forEach(x=>x.classList.toggle("hidden",!v13));
  if(!v13)return;
  $("recordProtocolNote").textContent="本日协议 v1.3（第二阶段正式记录）· M3、认知测量、手机规则、执行意向本阶段暂停；其余同 v1.2。";
  const noOpp=radioValue("m4.noStudyReason")==="无机会"&&$("eventList").children.length===0;
  form.querySelectorAll('[name="m4.procrastination"]').forEach(x=>{x.disabled=noOpp&&x.value!=="NA_s";});
  if(noOpp&&radioValue("m4.procrastination")!=="NA_s"&&!isPopulating)setRadio("m4.procrastination","NA_s");
  if(["夜班","白班","其他"].includes(radioValue("m1.workStatus")))$("workPeriodModule").open=true;
};
function v13AutofillM6(status){
  const flag=form.querySelector('[name="m6.autoFilled"]'),total=form.querySelector('[name="m6.driveTotal"]'),max=form.querySelector('[name="m6.driveMax"]');
  if(status==="休息"){
    let changed=false;
    if(total&&total.value===""){total.value="0";changed=true;}
    if(max&&max.value===""){max.value="0";changed=true;}
    if(!radioValue("m6.workload")){setRadio("m6.workload","NA_s");changed=true;}
    if(changed&&flag)flag.value="休息日自动预填";
  }else if(flag&&flag.value){
    if(total?.value==="0")total.value="";if(max?.value==="0")max.value="";if(radioValue("m6.workload")==="NA_s")setRadio("m6.workload","");
    flag.value="";
  }
}
function v13PredictionDeadline(r){
  const end=timeToMinute(r.m2?.mainEnd);
  if(r.m2?.mainStatus==="记录"&&end!==null){const d=new Date(`${v15Cal(r.date)}T00:00:00`);d.setMinutes(end+180);return d.getTime();}
  const c=Date.parse(r.createdAt);return Number.isFinite(c)?c+4*3600e3:null;
}
function v13CheckPrediction(value){
  const at=form.querySelector('[name="m7.predictedAt"]');
  if(!/^[1-5]$/.test(String(value))){if(at)at.value="";return;}
  const deadline=v13PredictionDeadline(readDailyForm());
  if(deadline&&Date.now()>deadline){setRadio("m7.predictedProcrastination","NA_u");if(at)at.value="";toast("已过起床后 3 小时：晨间预测按规则记为 NA_u，不事后补");}
  else if(at)at.value=nowIso();
}
function v13ShiftDate(date,days){const d=new Date(`${v15Cal(date)}T00:00:00`);d.setDate(d.getDate()+days);return `${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`;}
$("dailyForm").addEventListener("change",e=>{
  if(isPopulating||!usesV13(currentRecord))return;
  const name=e.target?.name||"";let handled=true;
  if(name==="m1.workStatus"){v13AutofillM6(e.target.value);}
  else if(name.startsWith("m6.")&&name!=="m6.autoFilled"){const f=form.querySelector('[name="m6.autoFilled"]');if(f)f.value="";}
  else if(name==="m7.predictedProcrastination"){v13CheckPrediction(e.target.value);}
  else if(name==="m4.noStudyReason"){}
  else handled=false;
  if(handled)setTimeout(()=>{markModule(name.split(".")[0]);applyBranchUI();onDailyChanged();},0);
});
$("workPeriodList").addEventListener("change",()=>{
  if(!usesV13(currentRecord))return;
  let shifted=false;
  for(const row of workPeriodRows){
    const s=timeToMinute(row.start),e=timeToMinute(row.end);
    if(row.startDate&&row.endDate===row.startDate&&s!==null&&e!==null&&e<=s){row.endDate=v13ShiftDate(row.startDate,1);shifted=true;}
  }
  if(shifted){workPeriodsTouched=true;renderWorkPeriods();onDailyChanged();toast("结束早于开始：已把结束日期改为次日，请核对");}
});
document.querySelectorAll("[data-add-work-type]").forEach(btn=>btn.addEventListener("click",()=>{
  const before=workPeriodRows.length;$("addWorkPeriod").click();
  if(workPeriodRows.length>before){workPeriodRows[workPeriodRows.length-1].type=btn.dataset.addWorkType;renderWorkPeriods();onDailyChanged();}
}));

// ---- 本周我在猜（显示在每日页顶部；存于本机设置，随完整JSON备份导出） ----
function renderWeeklyGuess(){
  const g=settings.weeklyGuess;
  $("weeklyGuessText").textContent=g?.text||"（周复盘时写一句“如果……就……”）";
  $("weeklyGuessMeta").textContent=g?.setAt?`${formatDateTime(g.setAt)} 写`:"";
}
const guessBaseApplySettings=applySettingsUI;
applySettingsUI=function(){guessBaseApplySettings();renderWeeklyGuess();};
$("editWeeklyGuess").addEventListener("click",()=>{
  const box=$("weeklyGuessEditor"),open=box.classList.contains("hidden");
  box.classList.toggle("hidden",!open);
  if(open){$("weeklyGuessInput").value=settings.weeklyGuess?.text||"";$("weeklyGuessInput").focus();}
});
$("saveWeeklyGuess").addEventListener("click",async()=>{
  const text=$("weeklyGuessInput").value.trim();if(!text){toast("先写一句，再保存");return;}
  const at=nowIso(),next=deepClone(settings);
  next.weeklyGuessHistory=[...(next.weeklyGuessHistory||[]),...(next.weeklyGuess?[next.weeklyGuess]:[])];
  next.weeklyGuess={text,setAt:at};
  try{await dbPut("settings",next);settings=next;renderWeeklyGuess();$("weeklyGuessEditor").classList.add("hidden");toast("本周的猜测已保存");}
  catch(e){console.error(e);toast("保存失败，请重试");}
});

// ---- v1.3 首日修订（beta.7-pwa.3）：任务三项＋截止 ----
const V13T_KEYS=["todayTask","taskValue","taskExpectancy","taskAt","taskTiming","deadline","deadlineTime","deadlineTimeUnknown"];
const V13T_TASK_NAMES=["m4.todayTask","m4.taskValue","m4.taskExpectancy"];
const v13tBaseNormalize=normalizeBranches;
normalizeBranches=function(r){
  const out=v13tBaseNormalize(r)||r;
  if(!out.m4)return out;
  if(!usesV13(out)){V13T_KEYS.forEach(k=>{if(out.m4[k]===null||out.m4[k]===undefined||out.m4[k]===false)delete out.m4[k];});return out;}
  const m=out.m4;
  if(typeof m.todayTask==="string")m.todayTask=m.todayTask.trim()||null;
  if(m.todayTask==="无"){m.taskValue="NA_s";m.taskExpectancy="NA_s";}
  if(m.deadline==="软截止"||m.deadline==="硬截止"){if(m.deadlineTimeUnknown)m.deadlineTime="NA_u";else if(["NA_s","NA_u"].includes(m.deadlineTime))m.deadlineTime=null;}
  else if(m.deadline==="NA_u")m.deadlineTime="NA_u";
  else if(present(m.deadline))m.deadlineTime="NA_s";
  const at=Date.parse(m.taskAt||""),limit=Number.isFinite(at)?v13PredictionDeadline(out):null;
  m.taskTiming=Number.isFinite(at)&&limit?(at<=limit?"起床后3小时内":"补填"):null;
  return out;
};
const v13tBaseScore=completionScore;
completionScore=function(r){
  const base=v13tBaseScore(r);
  if(!usesV13(r))return base;
  const n=29+MOODS.length+V12_FIELDS.length,extra=[r.m4?.todayTask,r.m4?.taskValue,r.m4?.taskExpectancy,r.m4?.deadline];
  return Math.round(100*(Math.round(base*n/100)+extra.filter(present).length)/(n+extra.length));
};
const v13tBaseValidate=validateDaily;
validateDaily=function(r){
  const c=v13tBaseValidate(r);
  if(!usesV13(r))return c;
  const m=r.m4||{};
  if(!present(m.todayTask))c.errors.push("M4 今天最想推进的一件事未填写（没有写“无”）");
  if(!present(m.taskValue))c.errors.push("M4 想做程度未填写");
  if(!present(m.taskExpectancy))c.errors.push("M4 把握未填写");
  if(present(m.todayTask)&&m.todayTask!=="无"&&(m.taskValue==="NA_s"||m.taskExpectancy==="NA_s"))c.errors.push("M4 写了任务时，想做程度和把握请打 1—5，记不清选 NA_u");
  if(!present(m.deadline))c.errors.push("M4 截止未填写");
  if((m.deadline==="软截止"||m.deadline==="硬截止")&&m.deadlineTime!=="NA_u"){
    if(!present(m.deadlineTime))c.errors.push("M4 截止时间未填写（记不清勾 NA_u）");
    else if(timeToMinute(m.deadlineTime)===null)c.errors.push("M4 截止时间格式无效，请输入如1830或18:30");
  }
  if(num(m.availableHours)===0&&present(m.deadline)&&m.deadline!=="NA_s")c.warnings.push("M4 可学习时间为 0：全天没有空闲时，截止一般选 NA_s，请核对");
  return c;
};
const v13tBaseText=formatDailyText;
formatDailyText=function(r,sessions=[]){
  let t=v13tBaseText(r,sessions);
  if(!usesV13(r))return t;
  const m=r.m4||{},timing=m.taskTiming==="补填"?"（晚于起床后 3 小时，补填）":m.taskTiming?"（起床后 3 小时内）":"";
  const task=[`今天最想推进的一件事（起床时填）：${asDisplay(m.todayTask)}`,`想做程度（起床时填）：${asDisplay(m.taskValue)}`,`把握（起床时填）：${asDisplay(m.taskExpectancy)}`,`任务三项首次填写时间（自动）：${m.taskAt?formatDateTime(m.taskAt)+timing:"（缺失）"}`].join("\n");
  const dl=[`截止：${asDisplay(m.deadline)}`,`截止时间：${asDisplay(m.deadlineTime)}`].join("\n");
  t=t.replace(/^计划学习时间：.*$/m,s=>`${s}\n${task}`).replace(/^可学习时间：.*$/m,s=>`${s}\n${dl}`);
  return t;
};
const v13tBaseBranch=applyBranchUI;
applyBranchUI=function(){
  v13tBaseBranch();
  if(!usesV13(currentRecord))return;
  $("recordProtocolNote").textContent="本日协议 v1.3（第二阶段正式记录）· 起床卡加任务三项，晚上加截止；M3、认知测量、手机规则、执行意向本阶段暂停。";
  const none=(form.querySelector('[name="m4.todayTask"]')?.value||"").trim()==="无";
  for(const n of ["m4.taskValue","m4.taskExpectancy"]){
    form.querySelectorAll(`[name="${n}"]`).forEach(x=>{x.disabled=none&&x.value!=="NA_s";});
    if(!isPopulating){if(none&&radioValue(n)!=="NA_s")setRadio(n,"NA_s");else if(!none&&radioValue(n)==="NA_s")setRadio(n,"");}
  }
  const dl=radioValue("m4.deadline");
  $("deadlineTimeRow").classList.toggle("hidden",!(dl==="软截止"||dl==="硬截止"));
  const unk=form.querySelector('[name="m4.deadlineTimeUnknown"]'),ti=form.querySelector('[name="m4.deadlineTime"]');
  if(unk&&ti)ti.disabled=unk.checked;
};
$("dailyForm").addEventListener("change",e=>{
  if(isPopulating||!usesV13(currentRecord))return;
  const name=e.target?.name||"";
  if(V13T_TASK_NAMES.includes(name)){
    const at=form.querySelector('[name="m4.taskAt"]');
    if(at&&!at.value&&present(String(e.target.value||"").trim()))at.value=nowIso();
    setTimeout(()=>{applyBranchUI();onDailyChanged();},0);
  }else if(name==="m4.deadline"||name==="m4.deadlineTimeUnknown"){setTimeout(()=>{applyBranchUI();onDailyChanged();},0);}
});

// ---- 协议 v1.4（第二阶段正式记录；PLO-CHG-20261201-01）----
// 计时与逐段评分、工作状态／睡眠日期／空闲窗口自动推算、记录负担最后打。
// 本层每一处改动都以 usesV14 判定；v1.4 之前的记录，文本与字段保持原样。
const V14_STOP_TEXT=`本版停用（${CHANGE_ID_V14}）`;
const V14_EXTRA_KEYS={m1:["workStatusSource","burdenAt"],m2:["mainStartOffsetSource","napsConfirmed","calledIn","calledInTime","calledInTimeUnknown"],m4:["extraTask1","extraTask2","windowStartOverride","windowStartOverrideOffset","windowStartNote"],m7:["narrative","predictedTiming"]};
const V14_STOPPED={m4:["firstAvailableStatus","firstAvailableTime","firstAvailableOffset","firstAvailableNote","efficiencyLimit"],m7:["dropped","dropTime","dropTimeUnknown","causeClarity","adjusted","strategy","reentered","obstacle"]};
const V14_FKS=[["flow6","我完全沉浸在正在做的事里。"],["flow8","每一步该做什么，我都清楚。"],["flow9","我觉得一切都在掌控之中。"]];
const V14_PROGRESS=[["1","1 没推进（原地打转）"],["2","2 推进一点（零碎产出）"],["3","3 推进一部分（约一半）"],["4","4 推进较多（大部分）"],["5","5 这段打算做的完成了"]];
const V14_RECALL_MS=2*3600e3;
const V14_CHANGE_LOG_TEXT = `PLO 协议 v1.4｜${CHANGE_ID_V14}（第二阶段正式记录）
APP 2.0.0-beta.8-pwa.1；每日协议 1.3 → 1.4；认知任务仍为 2.0.0；数据结构仍为 2。
生效点：锚定日期在 ${V14_START_DATE} 及以后的研究日新建时采用 v1.4；更早的研究日保留原协议，文本逐字不变，不批量升级。
依据：v1.3 首周复盘（Day131—137）与本人 11-30 的决定；每项的理由与出处见知识库《PLO每日协议 v1.4 修改清单（含理由与出处）》。
M1
1. 工作状态按工作时段自动推算：上班时段占到 0:00—5:00 任一时刻＝夜班；有上班、没占到＝白班；没有上班时段＝休息。可手动改，文本注明“自动”或“本人选择”。
2. 备班只写在工作时段；特殊情境不再写备班（写了会提醒）。
3. 记录负担移到最后的“收尾”处，全天最后一次填写时打，自动记评定时间。
M2
4. 主睡眠“前一日／当日开始”按起止时间自动推算（开始不早于结束＝前一日），可改。
5. 补充睡眠不再默认“无”：睡前点“今天没补觉”或添加补觉段；未确认时保存会黄色提醒，文本写“未确认”。
6. 前一晚备班与主睡眠重叠时，起床卡出现“昨晚是否被强制叫班”；被叫了记时间，可一键加一段上班。其余日子记 NA_s。
7. 主睡眠与备班／上班的重叠自动算出、写入文本（只提示，不改数据）。
8. 晨间预测、任务三项的“起床后 3 小时”判断，在主睡眠晚填时按补上的结束时间重算；晨间预测加注是否在时限内。
M4
9. 截止重新定义：从这一刻起必须去做一件躲不开的事（含准备与路上的时间）；叫班不算截止。题目与选项不变。
10. 全天未学习原因只留：无机会／有机会未启动／其他（写备注）。旧选项保留在旧记录里。
11. 效率限制因素停用（旧数据不动），由逐段流畅度替代。
12. 第一次可学习时刻停用（旧数据不动），改为自动推算：空闲窗口起点（主睡眠醒来后第一次不在上班／备班的时刻；可手动改并写原因）、窗口启动延迟（当天第一段学习开始减起点）、空闲窗口长度（起点到硬截止）。构念：意图—行动间隔（Steel 2007）。
13. 计时：选任务与类别 → 段前预测流畅度（1—7，可跳过记 NA_u）→ 开始 → 结束时评分；学习事件自动生成。忘了计时可手动补一段再评分；评分晚于该段结束 2 小时以上自动标“晚间回忆”。
14. 每段评分：流畅度 3 题（Flow Short Scale 第 6、8、9 题，Rheinberg、Vollmeyer、Engeser 2003；三题简版的日常重复测量见 Bartholomeyczik 等 2024；中文为自译，未经验证），1—7；推进程度 1—5（进展原则，Amabile & Kramer 2011；自定义操作化）；这件事完成了吗。
15. 3 题均分 ≤3 时追问：中途察觉到卡住了吗；察觉到了就写做了什么（监控—控制，Nelson & Narens 1990）。
16. 起床卡可再加最多两件“还想推进的事”，计时开始时直接点选。
17. 最想推进写“无”时晨间预测自动 NA_s；有任务时，预测针对这件事。
M5／M7
18. 自动标出“今天心里挂着的事”与“最想推进的一件事”相同／包含／不同（供四周观察）。
19. M7 停用效率明显下降、大概什么时候、原因清楚度、主动调整、调整策略、重新进入学习（旧数据不动），由第 15 条替代。
20. 最大障碍停用，改为选填“今天的一句经过”（新变量，不与旧项合并）。
跨日
21. 打开研究日时，若上一个研究日的草稿还没写完，顶部提醒“去补”。
其余 M1—M8 题目、分值、v1.2／v1.3 新增项与暂停项不变。逐段评分另存 study_segment_ratings.csv。`;

// ---------- 时间与时段 ----------
function v14Day(ms){const d=new Date(ms+8*3600e3);return `${d.getUTCFullYear()}-${pad2(d.getUTCMonth()+1)}-${pad2(d.getUTCDate())}`;}
function v14Clock(ms){const d=new Date(ms+8*3600e3);return `${pad2(d.getUTCHours())}:${pad2(d.getUTCMinutes())}`;}
function v14Stamp(ms){return Number.isFinite(ms)?`${v14Day(ms)} ${v14Clock(ms)}`:null;}
function v14Abs(date,time,dayOffset=0){
  const t=normalizeClockTime(time),cd=v15Cal(date);if(!t||!backupDate(cd))return null;
  const ms=Date.parse(`${cd}T${t}:00+08:00`);return Number.isFinite(ms)?ms+Number(dayOffset||0)*86400000:null;
}
function v14Overlap(a,b){return Math.max(0,Math.min(a.to,b.to)-Math.max(a.from,b.from));}
let v14Prev={forDate:null,record:null};
async function v14LoadPrev(date){
  v14Prev={forDate:date,record:null};
  try{
    const [finals,drafts]=await Promise.all([dbAll("daily"),dbAll("drafts")]);
    const byDate=new Map();
    for(const x of finals)if(x?.date&&x.date<date)byDate.set(x.date,x);
    for(const x of drafts)if(x?.date&&x.date<date)byDate.set(x.date,x);
    const last=[...byDate.keys()].sort().at(-1);
    v14Prev={forDate:date,record:last?byDate.get(last):null};
  }catch(e){console.error(e);}
}
function v14WorkSegments(r,withPrev=true){
  const own=r?.extensions?.workPeriods?.segments||[];
  const prev=withPrev&&r&&v14Prev.forDate===r.date?(v14Prev.record?.extensions?.workPeriods?.segments||[]):[];
  const seen=new Set(),out=[];
  for(const s of [...prev,...own]){
    const iv=workPeriodInterval(s);if(!iv||!WORK_PERIOD_TYPES.includes(s.type))continue;
    const key=`${s.type}|${iv.from}|${iv.to}`;if(seen.has(key))continue;seen.add(key);out.push({type:s.type,iv});
  }
  return out;
}
function v14MainSleep(r){
  if(r?.m2?.mainStatus!=="记录")return null;
  const off=Number(r.m2.mainStartOffset??-1),to=v14Abs(r.date,r.m2.mainEnd),from=v14Abs(r.date,r.m2.mainStart,Number.isFinite(off)?off:-1);
  return from!==null&&to!==null&&from<to?{from,to}:null;
}
function v14AutoShift(rows){
  const ups=(rows||[]).filter(s=>s.type==="上班");
  if(!ups.length)return "休息";
  const ivs=ups.map(workPeriodInterval).filter(Boolean);
  if(!ivs.length)return null;
  const night=ivs.some(iv=>{
    for(let w0=Date.parse(`${v14Day(iv.from)}T00:00:00+08:00`);w0<iv.to;w0+=86400000)if(Math.max(iv.from,w0)<Math.min(iv.to,w0+5*3600e3))return true;
    return false;
  });
  return night?"夜班":"白班";
}
function v14CallCondition(r){
  const segs=v14WorkSegments(r).filter(s=>String(s.type).startsWith("备班"));
  if(!segs.length)return false;
  const sleep=v14MainSleep(r);
  if(sleep)return segs.some(s=>v14Overlap(s.iv,sleep)>0);
  if(r?.m2?.mainStatus==="记录")return false;
  const dayStart=Date.parse(`${v15Cal(r.date)}T00:00:00+08:00`);
  return segs.some(s=>s.iv.to>dayStart&&s.iv.from<dayStart+12*3600e3);
}
function v14EventStart(date,e){return v14Abs(date,e.start,Number(e.dayOffset||0));}
function v14EventEnd(date,e){const s=v14EventStart(date,e),m=segmentMinutes(e);return s!==null&&Number.isFinite(m)?s+m*60000:null;}
function v14Window(r){
  const res={start:null,source:null,end:null,endLabel:null,delay:null,minutes:null,note:null};
  const ov=normalizeClockTime(r.m4?.windowStartOverride);
  if(ov){res.start=v14Abs(r.date,ov,Number(r.m4.windowStartOverrideOffset||0));res.source="手动";}
  else{
    const sleep=v14MainSleep(r);if(!sleep){res.note="主睡眠未记录，无法推算";return res;}
    let start=sleep.to,source="起床";const segs=v14WorkSegments(r);
    for(let guard=0;guard<12;guard++){const hit=segs.find(s=>s.iv.from<=start&&start<s.iv.to);if(!hit)break;start=hit.iv.to;source=`${hit.type}结束`;}
    res.start=start;res.source=source;
  }
  if(res.start===null){res.note="手动起点无效";return res;}
  const dt=normalizeClockTime(r.m4?.deadlineTime);
  if(r.m4?.deadline==="硬截止"&&dt){
    let e=v14Abs(v14Day(res.start),dt);if(e!==null&&e<=res.start)e+=86400000;
    const m=e!==null?(e-res.start)/60000:null;
    if(m!==null&&m>0&&m<=20*60){res.end=e;res.endLabel=`硬截止 ${dt}`;res.minutes=m;}
    else res.note="截止时间不在这段空闲里";
  }else res.note=r.m4?.deadline==="NA_s"?"全天没有空闲":"没有硬截止，算到睡前（由次日主睡眠补算）";
  const firsts=(r.m4?.events||[]).map(e=>v14EventStart(r.date,e)).filter(x=>x!==null).sort((a,b)=>a-b);
  if(firsts.length){const d=(firsts[0]-res.start)/60000;if(d>=0)res.delay=d;else res.note=`${res.note?res.note+"；":""}第一段学习早于窗口起点`;}
  return res;
}
function v14Same(a,b){
  const n=x=>String(x||"").replace(/[\s，。,.、；;：:！!？?“”"'（）()《》<>-]/g,"").toLowerCase();
  const x=n(a),y=n(b);if(!x||!y||x==="无"||y==="无")return "NA_s";
  if(x===y)return "相同";if(x.length>=2&&y.length>=2&&(x.includes(y)||y.includes(x)))return "包含";return "不同";
}
function v14SegMean(s){const v=V14_FKS.map(([k])=>Number(s?.[k]));return v.every(x=>Number.isInteger(x)&&x>=1&&x<=7)?Math.round(v.reduce((a,b)=>a+b,0)/3*100)/100:null;}
function v14SummaryText(r){
  const d=r.derived||{},n=(r.m4?.events||[]).length;
  if(!n)return "无学习段";
  const f=x=>x===null||x===undefined?"—":x;
  return `${n} 段；已评分 ${f(d.segmentsRated)} 段；流畅均值 ${f(d.flowMeanDay)}；段前预测偏差均值（实际−预测）${d.flowPredBiasMean===null||d.flowPredBiasMean===undefined?"—":(d.flowPredBiasMean>0?"+":"")+d.flowPredBiasMean}；推进均值 ${f(d.progressMeanDay)}；完成 ${f(d.segmentsDone)}/${n}；晚间回忆 ${f(d.segmentsRecall)} 段`;
}

// ---------- 规范化（派生、停用项、条件项） ----------
const v14BaseNormalize=normalizeBranches;
normalizeBranches=function(r){
  const out=v14BaseNormalize(r)||r;
  if(!usesV14(out)){
    for(const [m,keys] of Object.entries(V14_EXTRA_KEYS))if(out[m])keys.forEach(k=>delete out[m][k]);
    return out;
  }
  for(const [m,keys] of Object.entries(V14_STOPPED))if(out[m])keys.forEach(k=>{const v=out[m][k];if(v===null||v===undefined||v===""||v===false||v==="NA_s")delete out[m][k];});
  const m2=out.m2,m4=out.m4,m7=out.m7;
  if((m2.naps||[]).length)m2.napsConfirmed="有";else if(m2.napsConfirmed!=="无")m2.napsConfirmed=null;
  if(m2.mainStatus!=="记录")m2.mainStartOffsetSource=null;
  const cond=v14CallCondition(out);
  if(!cond){if(!["是","否"].includes(m2.calledIn))m2.calledIn="NA_s";}
  else if(m2.calledIn==="NA_s")m2.calledIn=null;
  if(m2.calledIn==="是"){if(m2.calledInTimeUnknown)m2.calledInTime="NA_u";else if(["NA_s","NA_u"].includes(m2.calledInTime))m2.calledInTime=null;}
  else{m2.calledInTime=["否","NA_s"].includes(m2.calledIn)?"NA_s":null;m2.calledInTimeUnknown=null;}
  for(const k of ["extraTask1","extraTask2"])if(typeof m4[k]==="string")m4[k]=m4[k].trim()||null;
  if(m4.todayTask==="无")m7.predictedProcrastination="NA_s";
  const pa=Date.parse(m7.predictedAt||""),lim=Number.isFinite(pa)?v13PredictionDeadline(out):null;
  m7.predictedTiming=/^[1-5]$/.test(String(m7.predictedProcrastination))&&Number.isFinite(pa)&&lim?(pa<=lim?"起床后3小时内":"晚于起床后3小时"):null;
  if(!normalizeClockTime(m4.windowStartOverride)){m4.windowStartOverride=null;m4.windowStartOverrideOffset=null;m4.windowStartNote=null;}
  if(typeof m7.narrative==="string")m7.narrative=m7.narrative.trim()||null;
  (m4.events||[]).forEach(e=>{
    const s=e.seg=e.seg&&typeof e.seg==="object"?e.seg:{entry:"手动",flowPred:"NA_u"};
    if(s.entry!=="计时")s.entry="手动";
    if(s.entry==="手动"||!present(s.flowPred))s.flowPred="NA_u";
    e.source=s.entry;
    s.flowMean=v14SegMean(s);
    if(s.flowMean!==null&&s.flowMean>3){s.stuckNoticed="NA_s";s.stuckAction="NA_s";}
    else if(s.stuckNoticed==="NA_s"){s.stuckNoticed=null;s.stuckAction=null;}
    if(s.stuckNoticed==="没察觉")s.stuckAction="NA_s";
    const pred=Number(s.flowPred);
    s.calibration=s.flowMean!==null&&Number.isInteger(pred)&&pred>=1&&pred<=7?Math.round((s.flowMean-pred)*100)/100:null;
    const endAbs=v14EventEnd(out.date,e),ra=Date.parse(s.ratedAt||"");
    s.recall=Number.isFinite(ra)&&endAbs!==null?(ra-endAbs>V14_RECALL_MS?"晚间回忆":"即时"):null;
  });
  const d=out.derived||(out.derived={});
  delete d.startDelayMinutes;
  const w=v14Window(out);
  d.windowStart=w.start!==null?v14Stamp(w.start):null;d.windowStartSource=w.source;d.windowEnd=w.endLabel;
  d.windowMinutes=w.minutes!==null?Math.round(w.minutes):null;d.windowStartDelayMinutes=w.delay!==null?Math.round(w.delay):null;d.windowNote=w.note;
  const sleep=v14MainSleep(out),parts=sleep?v14WorkSegments(out).map(s=>({type:s.type,from:Math.max(s.iv.from,sleep.from),to:Math.min(s.iv.to,sleep.to)})).filter(x=>x.to>x.from).sort((a,b)=>a.from-b.from):[];
  let overlapMs=0,run=null;
  for(const p of parts){if(!run||p.from>run.to){if(run)overlapMs+=run.to-run.from;run={from:p.from,to:p.to};}else run.to=Math.max(run.to,p.to);}
  if(run)overlapMs+=run.to-run.from;
  d.sleepWorkOverlapMinutes=sleep?Math.round(overlapMs/60000):null;
  d.sleepWorkOverlapTypes=parts.length?[...new Set(parts.map(x=>x.type))].join("、"):(sleep?"无":null);
  d.concernVsTask=v14Same(out.m5?.currentConcern,m4.todayTask);
  const segs=(m4.events||[]).map(e=>e.seg),rated=segs.filter(s=>s.flowMean!==null);
  d.segmentsRated=rated.length;
  d.flowMeanDay=rated.length?Math.round(rated.reduce((a,s)=>a+s.flowMean,0)/rated.length*100)/100:null;
  const cal=segs.map(s=>s.calibration).filter(x=>x!==null&&x!==undefined);
  d.flowPredBiasMean=cal.length?Math.round(cal.reduce((a,b)=>a+b,0)/cal.length*100)/100:null;
  const pr=segs.map(s=>Number(s.progress)).filter(x=>x>=1&&x<=5);
  d.progressMeanDay=pr.length?Math.round(pr.reduce((a,b)=>a+b,0)/pr.length*100)/100:null;
  d.segmentsDone=segs.filter(s=>s.done==="完成").length;d.segmentsRecall=segs.filter(s=>s.recall==="晚间回忆").length;
  for(const [m,keys] of Object.entries(V14_EXTRA_KEYS))keys.forEach(k=>{const v=out[m]?.[k];if(v===null||v===undefined||v===""||v===false)delete out[m][k];});
  return out;
};
const v14BaseReadEvents=readEvents;
readEvents=function(){return v14BaseReadEvents().map(e=>e.seg?{...e,seg:deepClone(e.seg)}:e);};

// ---------- 校验与完成度 ----------
const v14BaseValidate=validateDaily;
validateDaily=function(r){
  const c=v14BaseValidate(r);
  if(!usesV14(r))return c;
  const stopped=/第一次可学习时刻|效率限制因素|M7 效率|效率下降|原因清楚度|M7 主动调整|M7 调整策略|M7 重新进入学习|M7 最大障碍/;
  c.errors=c.errors.filter(e=>!stopped.test(e));c.warnings=c.warnings.filter(e=>!stopped.test(e));
  const m1=r.m1||{},m2=r.m2||{},m4=r.m4||{};
  if(!(m2.naps||[]).length&&m2.napsConfirmed!=="无")c.warnings.push("M2 补充睡眠还没确认：今天没补觉就点“今天没补觉”，有就添加一段");
  if(v14CallCondition(r)&&!["是","否"].includes(m2.calledIn))c.errors.push("M2 前一晚备班和主睡眠重叠：请回答“昨晚是否被强制叫班”");
  if(m2.calledIn==="是"&&m2.calledInTime!=="NA_u"){
    if(!present(m2.calledInTime))c.errors.push("M2 被叫班的时间未填写（记不清勾“记不清”）");
    else if(timeToMinute(m2.calledInTime)===null)c.errors.push("M2 被叫班的时间格式无效，请输入如0320或03:20");
  }
  if(m1.special==="工作"&&/备班/.test(m1.specialSummary||""))c.warnings.push("M1 备班不算特殊情境：备班只写在上面的“工作时段”里");
  if(["计划取消","健康突发"].includes(m4.noStudyReason))c.warnings.push("M4 v1.4 的未学习原因只留“无机会／有机会未启动／其他”：请改选，并在备注写原因");
  (m4.events||[]).forEach((e,i)=>{
    const s=e.seg||{},n=i+1;
    if(!V14_FKS.every(([k])=>/^[1-7]$/.test(String(s[k])))||!/^[1-5]$/.test(String(s.progress))||!["完成","没完成"].includes(s.done))c.errors.push(`M4 学习段${n}还没评分（点卡片里的“评分”）`);
    else if(s.flowMean!==null&&s.flowMean<=3){
      if(!["察觉到了","没察觉"].includes(s.stuckNoticed))c.errors.push(`M4 学习段${n}比较卡：请在评分里回答“察觉到卡住了吗”`);
      else if(s.stuckNoticed==="察觉到了"&&(!present(s.stuckAction)||s.stuckAction==="NA_s"))c.errors.push(`M4 学习段${n}：察觉后做了什么（没做写“没做”）`);
    }
  });
  if(present(m4.windowStartOverride)&&!present(m4.windowStartNote))c.warnings.push("M4 手动改了空闲窗口起点：建议写一句原因");
  const a=settings.activeSegment;if(a&&a.researchDate===r.date)c.warnings.push(`还有一段正在计时（${formatDateTime(a.startedAt)} 开始）；结束后再正式保存更完整`);
  c.errors=[...new Set(c.errors)];c.warnings=[...new Set(c.warnings)];
  return c;
};
const v14BaseScore=completionScore;
completionScore=function(r){
  if(!usesV14(r))return v14BaseScore(r);
  const get=p=>p.split(".").reduce((o,k)=>o?.[k],r);
  const keys=["m1.workStatus","m1.special","m1.sameDay","m1.burden","m2.mainStatus","m2.quality","m2.confidence","m2.wakeMood","m2.wakeEnergy","m7.predictedProcrastination","m4.todayTask","m4.taskValue","m4.taskExpectancy","m4.planStatus","m4.availableHours","m4.deadline","m4.lossPrimary","m4.lossSecondary","m4.procrastination","m4.confidence",...MOODS.map(k=>`m5.${k}`),"m5.mainEmotion","m5.reason","m5.currentConcern","m5.bedMood","m5.bedEnergy","m5.confidence","m6.driveTotal","m6.driveMax","m6.workload","m7.planned","m7.confidence","m8.extra"];
  const checks=keys.map(get);
  checks.push((r.m2?.naps||[]).length||r.m2?.napsConfirmed==="无"?1:null);
  if(v14CallCondition(r))checks.push(["是","否"].includes(r.m2?.calledIn)?1:null);
  const ev=r.m4?.events||[];
  if(!ev.length)checks.push(r.m4?.noStudyReason);
  else ev.forEach(e=>checks.push(v14SegMean(e.seg)!==null&&present(e.seg?.progress)&&present(e.seg?.done)?1:null));
  if(r.m7?.planned==="是")checks.push(r.m7.clarity,r.m7.satisfaction);
  return Math.round(100*checks.filter(present).length/checks.length);
};

// ---------- 协议文本 ----------
function v14EventLine(e,i){
  const s=e.seg||{};
  const head=`${i+1}. ${asDisplay(e.subject)}，${timeWithOffset(e.dayOffset,e.start)}～${asDisplay(e.end)}，${s.entry==="计时"?"计时":"手动补录"}${s.taskName?`，任务：${s.taskName}`:""}${e.note?`，备注：${e.note}`:""}`;
  const stuck=s.flowMean!==null&&s.flowMean!==undefined&&s.flowMean<=3?`；卡住：${asDisplay(s.stuckNoticed)}${s.stuckNoticed==="察觉到了"?`，做了：${asDisplay(s.stuckAction)}`:""}`:"";
  return `${head}\n   段前预测 ${asDisplay(s.flowPred)}；流畅 ${V14_FKS.map(([k])=>asDisplay(s[k])).join("/")}${s.flowMean!==null&&s.flowMean!==undefined?`（均 ${s.flowMean}）`:""}；推进 ${asDisplay(s.progress)}；完成：${asDisplay(s.done)}${stuck}；评分：${s.recall||"（缺失）"}`;
}
const v14BaseText=formatDailyText;
formatDailyText=function(r,sessions=[]){
  let t=v14BaseText(r,sessions);
  if(!usesV14(r))return t;
  const m1=r.m1||{},m2=r.m2||{},m4=r.m4||{},m7=r.m7||{},d=r.derived||{};
  const auto=v14AutoShift(r.extensions?.workPeriods?.segments||[]);
  const judge=m1.workStatusSource==="自动"?`自动（${auto==="夜班"?"上班时段占到 0—5 点":auto==="白班"?"有上班时段，没占到 0—5 点":auto==="休息"?"没有上班时段":"上班时段未填完"}）`:m1.workStatusSource==="手动"?`本人选择${auto&&auto!==m1.workStatus?`（自动推算为 ${auto}）`:""}`:"（缺失）";
  t=t.replace(/^工作状态：.*$/m,s=>`${s}\n工作状态判定：${judge}`);
  t=t.replace(/^记录负担：.*$/m,s=>`${s}\n记录负担评定时间（自动）：${m1.burdenAt?formatDateTime(m1.burdenAt):"（缺失）"}`);
  t=t.replace(/^补充睡眠：无$/m,()=>`补充睡眠：${m2.napsConfirmed==="无"?"无（已确认）":"未确认"}`);
  const called=m2.calledIn==="是"?`是，${asDisplay(m2.calledInTime)}`:`${asDisplay(m2.calledIn)}${m2.calledIn==="NA_s"?"（前一晚备班与主睡眠无重叠）":""}`;
  const overlap=d.sleepWorkOverlapMinutes?`${d.sleepWorkOverlapTypes} ${formatMinutes(d.sleepWorkOverlapMinutes)}`:(d.sleepWorkOverlapMinutes===0?"无":"（主睡眠未记录）");
  t=t.replace(/^睡眠备注：.*$/m,s=>`${s}\n昨晚是否被强制叫班：${called}\n主睡眠与工作时段重叠（自动）：${overlap}`);
  if(m7.predictedTiming)t=t.replace(/^晨间预测填写时间（自动）：.*$/m,s=>`${s}（${m7.predictedTiming==="起床后3小时内"?"起床后 3 小时内":"晚于起床后 3 小时"}）`);
  const hasEv=(m4.events||[]).length>0;
  const delay=d.windowStartDelayMinutes!==null&&d.windowStartDelayMinutes!==undefined?formatMinutes(d.windowStartDelayMinutes):(hasEv?`NA（${d.windowNote||"无法推算"}）`:(m4.noStudyReason==="有机会未启动"?"未启动":"NA_s（今天没有学习段）"));
  const win=[`第一次可学习时刻：${V14_STOP_TEXT}，改为自动推算空闲窗口`,
    `空闲窗口起点（自动）：${d.windowStart?`${d.windowStart}（${d.windowStartSource}${d.windowStartSource==="手动"&&m4.windowStartNote?`：${m4.windowStartNote}`:""}）`:`NA（${d.windowNote||"无法推算"}）`}`,
    `窗口启动延迟（自动）：${delay}`,
    `空闲窗口长度（自动）：${d.windowMinutes!==null&&d.windowMinutes!==undefined?`${formatMinutes(d.windowMinutes)}（至${d.windowEnd}）`:`NA（${d.windowNote||"无法推算"}）`}`].join("\n");
  t=t.replace(/^第一次可学习时刻：.*$/m,()=>win);
  t=t.replace(/^任务三项首次填写时间（自动）：.*$/m,s=>`${s}\n还想推进的事（选填）：${[m4.extraTask1,m4.extraTask2].filter(present).join("；")||"无"}`);
  t=t.replace(/学习事件日志：\n[\s\S]*?\n(?=全天未学习原因：)/,()=>`学习事件日志：\n${hasEv?m4.events.map(v14EventLine).join("\n"):"无"}\n`);
  t=t.replace(/^效率限制因素：.*$/m,()=>`效率限制因素：${V14_STOP_TEXT}，改为逐段流畅度`);
  t=t.replace(/^学习可信度：.*$/m,s=>`${s}\n逐段汇总（自动）：${v14SummaryText(r)}`);
  t=t.replace(/^今天心里挂着的事：.*$/m,s=>`${s}\n与“最想推进的一件事”比（自动）：${asDisplay(d.concernVsTask)}`);
  t=t.replace(/^效率明显下降：.*\n大概什么时候：.*\n原因清楚度：.*\n主动调整：.*\n调整策略：.*\n重新进入学习：.*\n最大障碍：.*$/m,()=>`效率下降六项：${V14_STOP_TEXT}，改为学习段结束时的低流畅追问\n最大障碍：${V14_STOP_TEXT}\n今天的一句经过（选填）：${present(m7.narrative)?m7.narrative:"（未写）"}`);
  return t;
};

// ---------- CSV ----------
const V14_SEG_HEADERS=["date","day","record_status","protocol_version","event_index","entry","task_key","task_name","subject","project_id","day_offset_start","start","end","derived_minutes","timer_started_at","timer_ended_at","flow_pred","flow_pred_at","flow_6_absorbed","flow_8_each_step_clear","flow_9_in_control","flow_mean","calibration_actual_minus_pred","progress","done","stuck_noticed","stuck_action","rated_at","re_rated_at","recall"];
const v14BaseCsv=makeCsvFiles;
makeCsvFiles=function(data){
  const files=v14BaseCsv(data),rows=[];
  for(const r of [...(data.daily||[]),...(data.drafts||[])])(r.m4?.events||[]).forEach((e,i)=>{
    const s=e.seg;if(!s||typeof s!=="object")return;
    rows.push({date:r.date,day:r.day,record_status:r.status,protocol_version:r.protocolVersion,event_index:i+1,entry:s.entry,task_key:s.taskKey||null,task_name:s.taskName||null,subject:e.subject,project_id:e.projectId||null,day_offset_start:e.dayOffset,start:e.start,end:e.end,derived_minutes:segmentMinutes(e),timer_started_at:s.startedAt||null,timer_ended_at:s.endedAt||null,flow_pred:s.flowPred,flow_pred_at:s.predAt||null,flow_6_absorbed:s.flow6,flow_8_each_step_clear:s.flow8,flow_9_in_control:s.flow9,flow_mean:s.flowMean,calibration_actual_minus_pred:s.calibration,progress:s.progress,done:s.done,stuck_noticed:s.stuckNoticed,stuck_action:s.stuckAction,rated_at:s.ratedAt||null,re_rated_at:s.reRatedAt||null,recall:s.recall||null});
  });
  files["study_segment_ratings.csv"]=rowsToCsv(V14_SEG_HEADERS,rows);
  files["protocol_change_1.4.txt"]=V14_CHANGE_LOG_TEXT;
  files["README.txt"]=(files["README.txt"]||"")+"\r\n协议 v1.4：study_segment_ratings.csv 是逐段评分（段前预测、流畅度 3 题 1—7、推进程度 1—5、完成与否、低流畅追问、评分是否晚间回忆）。daily.csv 中 v1.4 行停用的变量（第一次可学习时刻、效率限制因素、M7 效率下降六项、最大障碍）为空，表示停用，不是缺失；新增派生列 derived_window*、derived_sleepWorkOverlap*、derived_concernVsTask、derived_flowMeanDay 等由时间与评分自动算出。\r\n";
  return files;
};

// ---------- 界面 ----------
function v14Place(node,slotId){const slot=$(slotId);if(node&&slot&&node.nextElementSibling!==slot)slot.parentNode.insertBefore(node,slot);}
let v14WindowEditOpen=false;
const v14BaseBranch=applyBranchUI;
applyBranchUI=function(){
  v14BaseBranch();
  const v14=usesV14(currentRecord);
  document.querySelectorAll(".v14-only").forEach(x=>x.classList.toggle("hidden",!v14));
  document.querySelectorAll(".pre-v14").forEach(x=>x.classList.toggle("hidden",v14));
  if(!v14)document.querySelectorAll(".v14-cond").forEach(x=>x.classList.add("hidden"));
  document.body.classList.toggle("proto-v14",v14);
  v14Place($("burdenField"),v14?"burdenSlot":"burdenHome");
  v14Place($("predField"),v14?"predSlot":"predHome");
  v14UpdateSegmentPanel();
  if(!v14){$("prevDayNotice")?.classList.add("hidden");return;}
  $("recordProtocolNote").textContent="本日协议 v1.4（第二阶段正式记录）· 学习用计时并逐段评分；工作状态、睡眠日期、空闲窗口自动推算；记录负担最后打。M3、认知测量、手机规则、执行意向仍暂停。";
  $("addEvent").textContent="＋ 手动补一段（忘了计时时用）";
  const task=(form.querySelector('[name="m4.todayTask"]')?.value||"").trim(),none=task==="无";
  form.querySelectorAll('[name="m7.predictedProcrastination"]').forEach(x=>{x.disabled=none&&x.value!=="NA_s";});
  if(!isPopulating){
    if(none&&radioValue("m7.predictedProcrastination")!=="NA_s")setRadio("m7.predictedProcrastination","NA_s");
    else if(!none&&task&&radioValue("m7.predictedProcrastination")==="NA_s")setRadio("m7.predictedProcrastination","");
  }
  const unk=form.querySelector('[name="m2.calledInTimeUnknown"]'),ti=form.querySelector('[name="m2.calledInTime"]');if(unk&&ti)ti.disabled=unk.checked;
};
function v14Displays(r){
  if(!usesV14(r)){document.body.classList.remove("wake-done");return;}
  const d=r.derived||{},m1=r.m1||{},m2=r.m2||{},m4=r.m4||{};
  document.body.classList.toggle("wake-done",present(m2.wakeMood)&&present(r.m7?.predictedProcrastination));
  const auto=v14AutoShift(r.extensions?.workPeriods?.segments||[]);
  $("workStatusAutoHint").textContent=m1.workStatusSource==="手动"?`你手动选的。按上班时段自动推算是：${auto||"上班时段还没填完"}。`:
    `自动判断：${auto==="夜班"?"上班时段占到 0—5 点 → 夜班":auto==="白班"?"有上班时段，没占到 0—5 点 → 白班":auto==="休息"?"没有上班时段 → 休息（上过班就在下面加“上班”）":"上班时段还没填完"}`;
  $("workStatusResetAuto").classList.toggle("hidden",m1.workStatusSource!=="手动");
  $("offsetAutoHint").textContent=m2.mainStartOffsetSource==="手动"?"开始日期是你手动选的":m2.mainStartOffsetSource==="自动"?"开始日期已按时间自动判断，可改":"填完起止时间，会自动判断前一日／当日开始";
  const napN=(m2.naps||[]).length;
  $("confirmNoNap").textContent=m2.napsConfirmed==="无"?"撤销“没补觉”":"今天没补觉";
  $("confirmNoNap").classList.toggle("hidden",napN>0);
  $("napConfirmState").textContent=napN?`已记录 ${napN} 段补觉`:(m2.napsConfirmed==="无"?"✓ 已确认今天没补觉":"睡前确认：有补觉就添加，没有就点“今天没补觉”");
  $("napConfirmState").classList.toggle("pending",!napN&&m2.napsConfirmed!=="无");
  const cond=v14CallCondition(r);
  $("calledInField").classList.toggle("hidden",!cond);
  $("calledInTimeRow").classList.toggle("hidden",!(cond&&m2.calledIn==="是"));
  $("calledInAddWork").classList.toggle("hidden",!(cond&&m2.calledIn==="是"&&normalizeClockTime(m2.calledInTime)));
  $("sleepWorkOverlap").textContent=d.sleepWorkOverlapMinutes?formatMinutes(d.sleepWorkOverlapMinutes):(d.sleepWorkOverlapMinutes===0?"无":"—");
  $("sleepWorkOverlapK").textContent=d.sleepWorkOverlapMinutes?`主睡眠与${d.sleepWorkOverlapTypes}重叠（自动）`:"主睡眠与工作时段重叠（自动）";
  const delay=d.windowStartDelayMinutes!==null&&d.windowStartDelayMinutes!==undefined?formatMinutes(d.windowStartDelayMinutes):((m4.events||[]).length?"—":"还没有学习段");
  $("windowDisplay").innerHTML=d.windowStart?`<div><span>起点</span><strong>${esc(d.windowStart.startsWith(r.date)?d.windowStart.slice(11):d.windowStart.slice(5))}</strong><em>${esc(d.windowStartSource||"")}</em></div><div><span>启动延迟</span><strong>${esc(delay)}</strong></div><div><span>窗口长度</span><strong>${d.windowMinutes!==null&&d.windowMinutes!==undefined?esc(formatMinutes(d.windowMinutes)):"—"}</strong><em>${esc(d.windowEnd?`至${d.windowEnd}`:(d.windowNote||""))}</em></div>`:`<div class="hint">${esc(d.windowNote||"填完主睡眠后自动推算")}</div>`;
  $("windowEdit").classList.toggle("hidden",!(v14WindowEditOpen||present(m4.windowStartOverride)));
  $("segmentSummaryLine").textContent=`逐段汇总：${v14SummaryText(r)}`;
}
const v14BaseDerivedUI=updateDerivedUI;
updateDerivedUI=function(r=readDailyForm()){v14BaseDerivedUI(r);v14Displays(r);};
const v14BasePopulate=populateDaily;
populateDaily=function(r){
  v14WindowEditOpen=false;
  v14BasePopulate(r);
  if(usesV14(currentRecord)){try{v14Displays(normalizeBranches(deepClone(currentRecord)));}catch(e){console.error(e);}}
  v14RenderPrevNotice();v14UpdateSegmentPanel();
};
const v14BaseLoadDate=loadDate;
loadDate=async function(date,opts={}){if(date&&!navigationBusy)await v14LoadPrev(date);return v14BaseLoadDate(date,opts);};
function v14ApplyAutoShift(){
  const src=form.querySelector('[name="m1.workStatusSource"]');if(!src)return;
  const cur=radioValue("m1.workStatus");
  if(!src.value&&cur){src.value="手动";return;}
  if(src.value==="手动")return;
  const auto=v14AutoShift(workPeriodRows);if(!auto)return;
  if(cur!==auto){setRadio("m1.workStatus",auto);v13AutofillM6(auto);}
  src.value="自动";
}
const v14BaseChanged=onDailyChanged;
onDailyChanged=function(){
  if(!isPopulating&&!importBusy&&!maintenanceBusy&&usesV14(currentRecord))v14ApplyAutoShift();
  v14BaseChanged();
};
function v14AutoOffset(){
  const src=form.querySelector('[name="m2.mainStartOffsetSource"]');if(src?.value==="手动")return;
  const s=timeToMinute(form.querySelector('[name="m2.mainStart"]')?.value),e=timeToMinute(form.querySelector('[name="m2.mainEnd"]')?.value);
  if(s===null||e===null)return;
  const sel=form.querySelector('[name="m2.mainStartOffset"]'),want=s>=e?"-1":"0";
  if(sel&&sel.value!==want)sel.value=want;
  if(src)src.value="自动";
}
$("dailyForm").addEventListener("input",e=>{
  if(isPopulating||!usesV14(currentRecord))return;
  const n=e.target?.name||"";
  if(n==="m2.mainStart"||n==="m2.mainEnd")v14AutoOffset();
  else if(n==="m2.mainStartOffset"){const src=form.querySelector('[name="m2.mainStartOffsetSource"]');if(src)src.value="手动";}
  else if(n==="m1.workStatus"){const src=form.querySelector('[name="m1.workStatusSource"]');if(src)src.value=e.target.value===v14AutoShift(workPeriodRows)?"自动":"手动";}
  else if(n==="m1.burden"){const at=form.querySelector('[name="m1.burdenAt"]');if(at)at.value=nowIso();}
});
$("workStatusResetAuto").onclick=()=>{
  if(!usesV14(currentRecord))return;
  const src=form.querySelector('[name="m1.workStatusSource"]');if(src)src.value="自动";
  markModule("m1");onDailyChanged();toast("已恢复按上班时段自动判断");
};
$("confirmNoNap").onclick=()=>{
  if(!usesV14(currentRecord))return;
  if($("napList").children.length){toast("已有补觉段，不用再确认");return;}
  const h=form.querySelector('[name="m2.napsConfirmed"]');h.value=h.value==="无"?"":"无";
  markModule("m2");onDailyChanged();
};
$("calledInAddWork").onclick=()=>{
  const t=normalizeClockTime(form.querySelector('[name="m2.calledInTime"]')?.value);if(!t){toast("先填被叫的时间");return;}
  const r=readDailyForm(),sleep=v14MainSleep(r);let date=v15Cal(r.date);
  if(sleep){const cand=v14Abs(r.date,t);if(cand!==null&&cand>sleep.to)date=addDays(v15Cal(r.date),-1);}
  if(workPeriodRows.some(x=>x.type==="上班"&&x.startDate===date&&normalizeClockTime(x.start)===t)){toast("这段上班已经加过了");return;}
  workPeriodRows.push({id:uid("work"),type:"上班",startDate:date,start:t,endDate:date,end:""});
  workPeriodsTouched=true;$("workPeriodModule").open=true;renderWorkPeriods();markModule("m1");onDailyChanged();
  if(document.body.classList.contains("wake-card"))v13SetWake(false);
  const m1=document.querySelector('#dailyForm > details[data-module="m1"]');if(m1)m1.open=true;
  $("workPeriodModule").scrollIntoView({block:"center"});
  toast("已在 M1 工作时段加了一段上班，请补结束时间");
};
$("windowEditToggle").onclick=()=>{v14WindowEditOpen=!v14WindowEditOpen;$("windowEdit").classList.toggle("hidden",!(v14WindowEditOpen||present(form.querySelector('[name="m4.windowStartOverride"]')?.value)));};

// ---------- 上一个研究日没写完 ----------
function v14RenderPrevNotice(){
  const box=$("prevDayNotice");if(!box)return;
  const p=v14Prev.forDate===currentDate?v14Prev.record:null;
  if(!usesV14(currentRecord)||!p||p.status!=="draft"||settings.prevNoticeDismissed?.[p.date]){box.classList.add("hidden");return;}
  let errs=[];try{errs=validateDaily(normalizeBranches(deepClone(p))).errors;}catch(e){console.error(e);}
  if(!errs.length){box.classList.add("hidden");return;}
  box.innerHTML=`<strong>上一个研究日（${esc(v15Label(p.date))}）还没写完</strong>：还差 ${errs.length} 项必填。<div class="row" style="margin-top:8px;flex-wrap:wrap"><button type="button" class="small-btn primary" id="prevDayGo">去补</button><button type="button" class="small-btn" id="prevDayDismiss">知道了，不补</button></div>`;
  box.classList.remove("hidden");
  $("prevDayGo").onclick=async()=>{const back=currentDate;if(await loadDate(p.date,{remember:false}))toast(`补完后在顶部日期改回 ${back}`);};
  $("prevDayDismiss").onclick=async()=>{
    const next={...settings,prevNoticeDismissed:{...(settings.prevNoticeDismissed||{}),[p.date]:nowIso()}};
    try{await dbPut("settings",next);settings=next;}catch(e){console.error(e);}
    box.classList.add("hidden");
  };
}

// ---------- 学习段卡片（评分） ----------
function v14RenderRowSummary(row){
  const box=row.querySelector(".seg-rating");if(!box)return;
  const s=row._eventSnapshot?.seg||{},mean=v14SegMean(s),ok=mean!==null&&present(s.progress)&&present(s.done);
  const task=`<span class="seg-entry">${s.entry==="计时"?"计时":"手动补录"}</span>${s.taskName?`<span class="seg-task">${esc(s.taskName)}</span>`:""}`;
  box.querySelector(".seg-sum").innerHTML=ok?`${task}<span>流畅 <b>${esc(s.flow6)}/${esc(s.flow8)}/${esc(s.flow9)}</b>（均 ${Math.round(mean*10)/10}）</span><span>推进 <b>${esc(s.progress)}</b></span><span>${esc(s.done)}</span>${s.entry==="计时"?`<span class="seg-pred">预测 ${esc(s.flowPred)}</span>`:""}`:`${task}<span class="seg-missing">还没评分（必填）</span>`;
  box.querySelector(".seg-rate").textContent=ok?"改评分":"评分";
}
const v14BaseMakeEventRow=makeEventRow;
makeEventRow=function(e={}){
  const div=v14BaseMakeEventRow(e);
  if(!usesV14(currentRecord))return div;
  div.classList.add("v14-event");
  const snap=div._eventSnapshot||(div._eventSnapshot={});
  if(!snap.seg||typeof snap.seg!=="object")snap.seg={entry:"手动",flowPred:"NA_u"};
  const entry=snap.seg.entry==="计时"?"计时":"手动";
  const src=div.querySelector('[data-k="source"]');
  if(src){src.innerHTML=`<option value="${entry}">${entry==="计时"?"来源：计时":"来源：手动补录"}</option>`;src.value=entry;src.disabled=true;}
  const box=document.createElement("div");box.className="seg-rating";
  box.innerHTML='<div class="seg-sum"></div><button type="button" class="small-btn seg-rate">评分</button>';
  box.querySelector(".seg-rate").onclick=()=>v14RateRow(div);
  div.appendChild(box);v14RenderRowSummary(div);
  return div;
};

// ---------- 对话框 ----------
function v14Chips(key,options,value,{cols=null,list=false}={}){
  const cls=list?"chips list":cols?"chips grid":"chips";
  return `<div class="${cls}" data-key="${esc(key)}"${cols?` style="--cols:${cols}"`:""}>${options.map(([v,l])=>{const on=value!==null&&value!==undefined&&String(v)===String(value);return `<button type="button" class="chip${on?" on":""}${String(v).startsWith("NA_")?" na":""}" data-v="${esc(v)}" aria-pressed="${on}">${esc(l)}</button>`;}).join("")}</div>`;
}
function v14ChipValue(root,key){return root.querySelector(`.chips[data-key="${CSS.escape(key)}"] .chip.on`)?.dataset.v??null;}
function v14SetChip(root,key,value){root.querySelectorAll(`.chips[data-key="${CSS.escape(key)}"] .chip`).forEach(b=>{const on=value!==null&&value!==undefined&&b.dataset.v===String(value);b.classList.toggle("on",on);b.setAttribute("aria-pressed",String(on));});}
function v14BindChips(root,onChange){
  root.querySelectorAll(".chips").forEach(g=>g.addEventListener("click",e=>{
    const b=e.target.closest(".chip");if(!b||!g.contains(b))return;
    v14SetChip(root,g.dataset.key,b.dataset.v);onChange&&onChange(g.dataset.key);
  }));
}
function v14Dialog({title,html,ok="确定",cancel="取消",extra=null,setup}){
  return new Promise(resolve=>{
    const d=$("segmentDialog"),body=$("segDlgBody"),okB=$("segDlgOk"),cB=$("segDlgCancel"),xB=$("segDlgExtra");
    $("segDlgTitle").textContent=title;body.innerHTML=html;
    okB.textContent=ok;cB.textContent=cancel;xB.textContent=extra||"";xB.classList.toggle("hidden",!extra);
    let getValue=()=>null;
    const refresh=()=>{okB.disabled=!getValue();};
    getValue=setup(body,refresh)||(()=>null);
    const done=v=>{d.close();okB.onclick=cB.onclick=xB.onclick=null;d.oncancel=null;resolve(v);};
    okB.onclick=()=>{const v=getValue();if(v)done(v);};cB.onclick=()=>done(null);xB.onclick=()=>done("__extra__");
    d.oncancel=e=>{e.preventDefault();done(null);};
    refresh();d.showModal();body.scrollTop=0;
  });
}
function v14RateDialog({title,sub,seg={},note="",manual=false,extra=null,ok="保存",cancel="取消"}){
  const scale=[1,2,3,4,5,6,7].map(n=>[n,String(n)]);
  const html=`<div class="dlg-sub">${esc(sub||"")}</div>${manual?'<div class="dlg-sub">手动补录：开始前没有预测，段前预测记 NA_u。</div>':""}
${V14_FKS.map(([k,q],i)=>`<div class="dlg-q"><div class="dlg-label">${i+1}. ${esc(q)}</div>${v14Chips(k,scale,seg[k],{cols:7})}<div class="scale-anchors"><span>1 完全不是</span><span>4 部分是</span><span>7 非常是</span></div></div>`).join("")}
<div class="dlg-q"><div class="dlg-label">4. 这一段，让要推进的事前进了多少？</div>${v14Chips("progress",V14_PROGRESS,seg.progress,{list:true})}</div>
<div class="dlg-q"><div class="dlg-label">5. 这件事完成了吗？</div>${v14Chips("done",[["完成","完成了"],["没完成","没完成"]],seg.done)}</div>
<div class="dlg-q dlg-follow hidden"><div class="dlg-label">这一段比较卡（3 题均分 ≤3）。中途你察觉到自己卡住了吗？</div>${v14Chips("stuckNoticed",[["察觉到了","察觉到了"],["没察觉","没察觉"]],["察觉到了","没察觉"].includes(seg.stuckNoticed)?seg.stuckNoticed:null)}<div class="dlg-action hidden"><div class="dlg-label" style="margin-top:12px">察觉后做了什么？</div><input type="text" class="dlg-text" data-key="stuckAction" maxlength="20" placeholder="如：换一道题；起身走走；没做" value="${esc(seg.stuckAction&&seg.stuckAction!=="NA_s"?seg.stuckAction:"")}"></div></div>
<div class="dlg-q"><div class="dlg-label">备注（选填）</div><input type="text" class="dlg-text" data-key="note" maxlength="50" placeholder="具体做了什么／中断，可空" value="${esc(note||"")}"></div>`;
  return v14Dialog({title,html,ok,cancel,extra,setup:(b,refresh)=>{
    const follow=b.querySelector(".dlg-follow"),act=b.querySelector(".dlg-action"),actIn=b.querySelector('[data-key="stuckAction"]');
    const mean=()=>{const v=V14_FKS.map(([k])=>Number(v14ChipValue(b,k)));return v.every(x=>x>=1)?v.reduce((a,c)=>a+c,0)/3:null;};
    const sync=()=>{const m=mean(),low=m!==null&&m<=3;follow.classList.toggle("hidden",!low);act.classList.toggle("hidden",!(low&&v14ChipValue(b,"stuckNoticed")==="察觉到了"));refresh();};
    v14BindChips(b,sync);actIn.addEventListener("input",refresh);sync();
    return ()=>{
      const v={};for(const [k] of V14_FKS){v[k]=v14ChipValue(b,k);if(!v[k])return null;}
      v.progress=v14ChipValue(b,"progress");v.done=v14ChipValue(b,"done");if(!v.progress||!v.done)return null;
      if(mean()<=3){v.stuckNoticed=v14ChipValue(b,"stuckNoticed");if(!v.stuckNoticed)return null;v.stuckAction=v.stuckNoticed==="察觉到了"?actIn.value.trim():"NA_s";if(!v.stuckAction)return null;}
      else{v.stuckNoticed="NA_s";v.stuckAction="NA_s";}
      v.note=b.querySelector('[data-key="note"]').value.trim()||null;return v;
    };
  }});
}
async function v14RateRow(row){
  if(!usesV14(currentRecord))return;
  const snap=row._eventSnapshot||(row._eventSnapshot={}),seg=snap.seg||(snap.seg={entry:"手动",flowPred:"NA_u"});
  const subj=row.querySelector('[data-k="subject"]')?.selectedOptions[0]?.dataset.subject||"还没选类别";
  const st=row.querySelector('[data-k="start"]').value,en=row.querySelector('[data-k="end"]').value;
  const res=await v14RateDialog({title:seg.entry==="计时"?"修改这一段的评分":"给这一段评分",sub:`${subj}${seg.taskName?` · ${seg.taskName}`:""}｜${st||"开始?"}～${en||"结束?"}`,seg,note:row.querySelector('[data-k="note"]').value,manual:seg.entry!=="计时",ok:"保存评分"});
  if(!res||res==="__extra__")return;
  const at=nowIso();
  for(const k of ["flow6","flow8","flow9","progress","done","stuckNoticed","stuckAction"])seg[k]=res[k];
  if(!seg.ratedAt)seg.ratedAt=at;else seg.reRatedAt=at;
  row.querySelector('[data-k="note"]').value=res.note||"";
  v14RenderRowSummary(row);changedByRepeat("m4");
}

// ---------- 计时 ----------
let v14Tick=null;
async function v14SaveSettings(patch){
  const next={...settings,...patch};
  try{await dbPut("settings",next);settings=next;v14UpdateSegmentPanel();return true;}
  catch(e){console.error(e);toast("本机写入未确认，请重试");return false;}
}
function v14UpdateSegmentPanel(){
  const a=settings.activeSegment,panel=$("segmentPanel");if(!panel)return;
  panel.classList.toggle("hidden",!(a||usesV14(currentRecord)));panel.classList.toggle("running",!!a);
  $("segmentIdle").classList.toggle("hidden",!!a);$("segmentRunning").classList.toggle("hidden",!a);
  clearInterval(v14Tick);v14Tick=null;
  if(!a)return;
  const upd=()=>{const m=Math.max(0,Math.floor((Date.now()-Date.parse(a.startedAt))/60000));$("segmentElapsed").textContent=`${Math.floor(m/60)}:${pad2(m%60)}`;};
  upd();v14Tick=setInterval(upd,20000);
  $("segmentLabel").textContent=`${a.subject}${a.taskName?` · ${a.taskName}`:""}`;
  $("segmentSince").textContent=`${v14Clock(Date.parse(a.startedAt))} 开始 · 段前预测 ${a.flowPred}${a.researchDate!==currentDate?` · 属于 ${a.researchDate} 的研究日`:""}`;
}
async function v14StartSegment(){
  if(settings.activeSegment){toast("已有一段在计时，先结束它");return;}
  if(!currentRecord||!usesV14(currentRecord)){toast("这一天不是 v1.4 记录，不能计时");return;}
  if(importBusy||maintenanceBusy||navigationBusy||cogRun){toast("请先完成当前操作");return;}
  const r=readDailyForm();ensureProjectSettings();
  const tasks=[["main",r.m4.todayTask],["extra1",r.m4.extraTask1],["extra2",r.m4.extraTask2]].filter(([,v])=>present(v)&&v!=="无");
  const projects=settings.projects.filter(p=>p.active),mem=settings.taskProjectMemory||{};
  const html=`<div class="dlg-q"><div class="dlg-label">这一段做哪件事？</div>${v14Chips("task",[...tasks,["other","其他"]],tasks.length?tasks[0][0]:"other")}<input type="text" class="dlg-text hidden" data-key="otherName" maxlength="20" placeholder="其他：写几个字（可空）"></div>
<div class="dlg-q"><div class="dlg-label">归到哪一类？</div>${v14Chips("project",projects.map(p=>[p.id,p.name]),null)}</div>
<div class="dlg-q"><div class="dlg-label">预计这一段会有多顺？</div><div class="dlg-sub">顺＝专注、知道每一步、掌控得住。凭第一感觉，不用想理由。</div>${v14Chips("flowPred",[...[1,2,3,4,5,6,7].map(n=>[n,String(n)]),["NA_u","跳过"]],null,{cols:8})}<div class="scale-anchors"><span>1 很卡</span><span>4 一般</span><span>7 非常顺</span></div></div>`;
  const value=await v14Dialog({title:"开始一段学习",html,ok:"开始计时",setup:(b,refresh)=>{
    const other=b.querySelector('[data-key="otherName"]');let touched=false;
    const nameOf=tk=>tk==="other"?(other.value.trim()||null):(tasks.find(([k])=>k===tk)||[])[1]||null;
    const sync=key=>{
      if(key==="project")touched=true;
      const tk=v14ChipValue(b,"task");other.classList.toggle("hidden",tk!=="other");
      if(!touched){const pid=mem[nameOf(tk)];v14SetChip(b,"project",pid&&projects.some(p=>p.id===pid)?pid:null);}
      refresh();
    };
    v14BindChips(b,sync);other.addEventListener("input",refresh);sync(null);
    return ()=>{
      const tk=v14ChipValue(b,"task"),pid=v14ChipValue(b,"project"),pred=v14ChipValue(b,"flowPred");if(!tk||!pid||!pred)return null;
      const p=projects.find(x=>x.id===pid);if(!p)return null;
      return {taskKey:tk,taskName:nameOf(tk),subject:p.name,projectId:p.id,projectNameRevision:p.revision||1,flowPred:pred};
    };
  }});
  if(!value)return;
  const at=nowIso();
  if(await v14SaveSettings({activeSegment:{id:uid("seg"),researchDate:currentDate,startedAt:at,predAt:at,...value}}))toast("开始计时；做完回来点“结束这一段”");
}
function v14EventFromActive(a,endedAt,res){
  const s=Date.parse(a.startedAt),e=Date.parse(endedAt),off=dayDiff(v14Day(s),a.researchDate);
  return {subject:a.subject,projectId:a.projectId,projectNameRevision:a.projectNameRevision,dayOffset:Math.max(0,Math.min(1,off)),start:v14Clock(s),end:v14Clock(e),source:"计时",note:res.note||null,
    seg:{entry:"计时",taskKey:a.taskKey,taskName:a.taskName||null,startedAt:a.startedAt,endedAt,predAt:a.predAt,flowPred:a.flowPred,flow6:res.flow6,flow8:res.flow8,flow9:res.flow9,progress:res.progress,done:res.done,stuckNoticed:res.stuckNoticed,stuckAction:res.stuckAction,ratedAt:nowIso()}};
}
async function v14EndSegment(){
  const a=settings.activeSegment;if(!a)return;
  if(importBusy||maintenanceBusy||navigationBusy||cogRun){toast("请先完成当前操作");return;}
  const endedAt=nowIso(),mins=Math.max(0,Math.round((Date.parse(endedAt)-Date.parse(a.startedAt))/60000));
  const res=await v14RateDialog({title:"结束这一段",sub:`${a.subject}${a.taskName?` · ${a.taskName}`:""}｜${v14Clock(Date.parse(a.startedAt))}～${v14Clock(Date.parse(endedAt))}（${formatMinutes(mins)}）${mins>360?"。这段超过 6 小时，是不是忘了结束？保存后可在卡片里改结束时间。":""}`,extra:"这段不算",ok:"保存这一段",cancel:"继续计时"});
  if(!res)return;
  if(res==="__extra__"){
    if(await askDialog("这段不算？","<p>这段计时会删除，不写进记录。</p>",{ok:"删除这段"})){await v14SaveSettings({activeSegment:null});toast("已删除这段计时");}
    return;
  }
  if(currentDate!==a.researchDate){
    if(!(await loadDate(a.researchDate,{remember:false}))){toast("没能打开开始那天的记录，计时保留");return;}
    toast(`已回到 ${a.researchDate}（这段开始的研究日）写入`);
  }
  if(!usesV14(currentRecord)){toast("这一天不是 v1.4 记录，计时保留");return;}
  $("eventList").appendChild(makeEventRow(v14EventFromActive(a,endedAt,res)));changedByRepeat("m4");
  const mem={...(settings.taskProjectMemory||{})};if(a.taskName)mem[a.taskName]=a.projectId;
  clearTimeout(draftTimer);const saved=await saveDraft();
  await v14SaveSettings({activeSegment:null,taskProjectMemory:mem});
  toast(saved?"这一段已记下":"这一段已写入页面，草稿保存尚未确认，请先保留文字");
}
$("segmentStart").onclick=v14StartSegment;
$("segmentEnd").onclick=v14EndSegment;

// ---- 协议 v1.5（第二阶段正式记录·基线冻结至 2027-03-01；PLO-CHG-20261208-01）----
// 研究日＝两次整觉之间醒着的那一段；同一日期可有多个研究日（键：YYYY-MM-DD、YYYY-MM-DD-2……）。
// 保存永不被拦、每次保存留一个带时间戳的版本；提示可点击跳转；待命中、得知截止的时刻、一键“本段没学”。
// 题目与文本只在 usesV15 时改变；保存流程、提示跳转、工作时段默认值与核对提醒对 v1.4 记录同样生效（不改其数据含义与文本）。
const V15_VERSION_REASON="本人保存（版本）";
const V15_EXTRA_KEYS={m2:["prevStandbyOpen","prevStandbyEnd","prevStandbyEndUnknown"],m4:["deadlineKnown","deadlineKnownTime","deadlineKnownTimeUnknown","noStudyQuick","noStudyQuickAt"]};
const V15_DERIVED_KEYS=["prevStandbyEnd","prevStandbyEndSource"];
const V15_CHANGE_LOG_TEXT=`PLO 协议 v1.5｜${CHANGE_ID_V15}（第二阶段正式记录·基线冻结）
APP 2.0.0-beta.9-pwa.1；每日协议 1.4 → 1.5；认知任务仍为 2.0.0；数据结构仍为 2。
生效点：日期在 ${V15_START_DATE} 及以后新建的研究日采用 v1.5；更早的研究日保留原协议，文本逐字不变。
冻结：v1.5 是校准期最后一版。冻结至 2027-03-01，期间只修大 bug（数据丢失或记错、挡住填写、每天都会碰到的口径问题）和不影响作答的界面问题，不增、删、改任何题目；新想法记入候选清单，2027-03-01 用 12 周数据一起决定。
依据：v1.4 首周复盘（Day138—143）与本人 12-07 的决定（D59—D68）；每项理由与出处见知识库《2026-12-07 PLO v1.4首周复盘（Day138–143）》。
1. 研究日：定义不变（从主睡眠结束到下一次主睡眠开始）。主睡眠改为“躺下时你认定今天到此结束的那一觉”：打算睡到自然醒或起床闹钟、醒来开始新的一天；待命时上床、打算睡到天亮或被叫也算。夜班前预睡、白天眯一会儿不算（记补充睡眠）。不再按睡了多久事后判定（原“被叫班打断且不足 3 小时不算起床”一句停用）。依据：双过程模型（Borbély 1982）——清醒期的状态取决于前一觉与生物钟时间。
2. 开新研究日：隔天醒来，点页面上方“整觉醒来 → 开始今日”；同一天第二次整觉醒来，点日期栏的“整觉醒来·开新研究日”，记为同日第 2 个研究日（键 YYYY-MM-DD-2）。日期只作标签，研究日的身份看 Day 编号（连续编号）。主睡眠醒来就是起床，照常打分；被叫班打断也照实打分。躺下没睡着又起来＝研究日继续；本想眯一会儿却睡到自然醒＝算主睡眠，前一天的睡前项按次日补填处理。
3. 保存永不被拦：有必填未填时也存下，红色（必填或矛盾）与黄色（提醒）提示在保存后显示；没有红色时自动标为完整。每次按“保存”留一个带时间戳的版本（与上一版内容相同则不重复），随完整 JSON 导出；版本索引另存 save_versions.csv。研究日的第一次保存会请本人确认 Day 编号（取消也照样保存）。
4. 提示可以点：点任一条，跳到那一题或那一模块。起床卡里保存时只列起床卡上的题，白天和晚上的题只报个数（关掉起床卡或晚上保存时逐项列出）。
5. 备班＝待命：截止新增“待命中（不知道几点被叫）”。外单位备班要动身过去，算硬截止。依据：延伸工作可得性／待命研究（Dettmers 等 2016，J Occup Health Psychol）。
6. 睡下时还在备班：工作时段可勾“睡下时还在备班”，结束时间不填；下一研究日起床卡问“昨晚是否被强制叫班”——被叫的时间就是备班结束；没被叫，就填备班几点结束（交班）。原记录不回改。
7. 硬截止新增一题：这个截止什么时候知道的（提前知道／当天才知道，几点）。
8. 空闲窗口不再在记录器里推算，复盘时由原始时间（睡眠、工作时段、学习段）离线计算。
9. M4 一键“本段没学”：没机会（未学习原因、可学习时间 0、截止 NA_s、拖延 NA_s 一次填好；有工作时段时首要流失来源预填“工作”，可改）；有机会没启动（只记原因，拖延程度与可学习时间本人打）。时间流失次要来源与学习可信度留给本人。
10. 提醒：最想推进＝“无”却选“有机会未启动”时提醒核对（拖延只针对自己打算做的事）。
11. 工作时段：新加一段时，开始默认接上一段的结束（修 Day139、142 跨午夜日期写错）；开始与上一段结束同刻却不同日、或“上班”与主睡眠重叠超过 1 小时时提醒核对。
12. 小修：“心里挂着的事”与“最想推进”的比对增加“相近”（字面相似，如“计划任务／任务计划”）；提示“开会、培训也算上班，写进工作时段”；可信度用法约定“只有这一块明显靠猜时才往下调”。
其余题目、分值、编码与 v1.4 相同。`;

// ---------- 研究日键 ----------
function v15Cal(k){return typeof k==="string"?k.slice(0,10):"";}
function v15Index(k){const m=typeof k==="string"?k.match(/^\d{4}-\d{2}-\d{2}-([2-9])$/):null;return m?Number(m[1]):1;}
function v15ValidKey(k){return typeof k==="string"&&/^\d{4}-\d{2}-\d{2}(-[2-9])?$/.test(k)&&backupDate(k.slice(0,10));}
function v15Label(k){if(!k)return "";const n=v15Index(k);return n>1?`${v15Cal(k)} 第${n}个`:v15Cal(k);}
const usesV15=r=>["1.5","1.5.1"].includes(r?.protocolVersion);
function v15PrevOpenStandby(prev){return !!prev&&usesV15(prev)&&(prev.extensions?.workPeriods?.segments||[]).some(s=>String(s?.type||"").startsWith("备班")&&s.openEnd===true);}
// 用补记的结束时刻把前一研究日“睡下时仍在备班”的那段补完整，只用于本研究日的重叠计算；原记录不改。
function v15ClosedPrevStandby(r){
  const end=normalizeClockTime(r?.derived?.prevStandbyEnd);
  if(!end||v14Prev.forDate!==r.date||!v14Prev.record)return [];
  const out=[];
  for(const s of v14Prev.record.extensions?.workPeriods?.segments||[]){
    const st=normalizeClockTime(s?.start);
    if(s?.openEnd!==true||!String(s.type||"").startsWith("备班")||!backupDate(s.startDate)||!st)continue;
    const from=Date.parse(`${s.startDate}T${st}:00+08:00`);let to=Date.parse(`${s.startDate}T${end}:00+08:00`);
    if(Number.isFinite(to)&&!(to>from))to+=86400000;
    if(Number.isFinite(from)&&Number.isFinite(to)&&to>from)out.push({type:s.type,iv:{from,to}});
  }
  return out;
}
function v15OpenNow(r){return v14Prev.forDate===r?.date?v15PrevOpenStandby(v14Prev.record):r?.m2?.prevStandbyOpen===true;}

// ---------- 工作时段：默认接上一段、睡下时仍在备班 ----------
function v15NewWorkRow(){
  const last=[...workPeriodRows].reverse().find(r=>backupDate(r.endDate)&&normalizeClockTime(r.end));
  if(last)return {id:uid("work"),type:"",startDate:last.endDate,start:normalizeClockTime(last.end),endDate:last.endDate,end:""};
  const d=v15Cal(currentDate);return {id:uid("work"),type:"",startDate:d,start:"",endDate:d,end:""};
}
const v15BaseRenderWork=renderWorkPeriods;
renderWorkPeriods=function(){
  v15BaseRenderWork();
  if(!usesV15(currentRecord)||workPeriodsUnsupported)return;
  const cards=[...$("workPeriodList").children];
  workPeriodRows.forEach((row,i)=>{
    const card=cards[i];if(!card)return;
    const lab=document.createElement("label");lab.className="small-btn v15-open";
    const cb=document.createElement("input");cb.type="checkbox";cb.className="v15-open-check";cb.style.cssText="width:auto;margin-right:6px";cb.checked=row.openEnd===true;
    lab.append(cb,document.createTextNode("睡下时还在备班（结束时间醒来后在起床卡补）"));
    const ends=[...card.querySelectorAll('input[aria-label^="工作时段结束"]')];
    const sync=()=>{
      const standby=String(row.type||"").startsWith("备班");
      lab.classList.toggle("hidden",!standby);
      if(!standby&&row.openEnd){delete row.openEnd;cb.checked=false;}
      ends.forEach(x=>{x.disabled=standby&&row.openEnd===true;});
    };
    cb.onchange=()=>{
      if(cb.checked){row.openEnd=true;row.end="";ends.forEach(x=>{if(x.type!=="date")x.value="";});}
      else delete row.openEnd;
      workPeriodsTouched=true;sync();refreshWorkPeriodSummary();onDailyChanged();
    };
    card.querySelector("select")?.addEventListener("change",sync);
    const btn=[...card.querySelectorAll("button")].at(-1);card.insertBefore(lab,btn||null);sync();
  });
};
function v15WorkChecks(r,c){
  const rows=r.extensions?.workPeriods?.segments||[];
  for(let i=1;i<rows.length;i++){
    const a=rows[i-1],b=rows[i],ta=normalizeClockTime(a.end),tb=normalizeClockTime(b.start);
    if(ta&&tb&&ta===tb&&backupDate(a.endDate)&&backupDate(b.startDate)&&a.endDate!==b.startDate)
      c.warnings.push(`工作时段${i+1}的开始（${b.startDate} ${tb}）和第${i}段的结束是同一时刻，日期却不同：是不是应为 ${a.endDate}？`);
  }
  const sleep=v14MainSleep(r);
  if(sleep)rows.forEach((s,i)=>{
    if(s.type!=="上班")return;const iv=workPeriodInterval(s);if(!iv)return;
    const m=v14Overlap(iv,sleep)/60000;
    if(m>60)c.warnings.push(`主睡眠和“上班”（工作时段${i+1}）重叠 ${formatMinutes(Math.round(m))}：请核对这段上班的日期`);
  });
}

// ---------- 叫班：前一研究日睡下时仍在备班 ----------
const v15BaseCallCondition=v14CallCondition;
v14CallCondition=function(r){
  if(v15BaseCallCondition(r))return true;
  return usesV15(r)&&v15OpenNow(r);
};

// ---------- 规范化 ----------
function v15SameText(a,b){
  const base=v14Same(a,b);if(base!=="不同")return base;
  const chars=x=>[...String(x||"").replace(/[\s，。,.、；;：:！!？?“”"'（）()《》<>\-—]/g,"").toLowerCase()];
  const x=new Set(chars(a)),y=new Set(chars(b));if(x.size<2||y.size<2)return base;
  let inter=0;for(const ch of x)if(y.has(ch))inter++;
  return inter/(x.size+y.size-inter)>=0.6?"相近":"不同";
}
const v15BaseNormalize=normalizeBranches;
normalizeBranches=function(r){
  const out=v15BaseNormalize(r)||r;
  const clean=()=>{for(const [m,keys] of Object.entries(V15_EXTRA_KEYS))keys.forEach(k=>{const v=out[m]?.[k];if(v===null||v===undefined||v===""||v===false)delete out[m][k];});};
  if(!usesV15(out)){clean();return out;}
  const m2=out.m2,m4=out.m4,d=out.derived||(out.derived={});
  for(const k of ["windowStart","windowStartSource","windowEnd","windowMinutes","windowStartDelayMinutes","windowNote",...V15_DERIVED_KEYS])delete d[k];
  // 截止：待命中、硬截止什么时候知道的
  if(m4.deadline==="待命中")m4.deadlineTime="NA_s";
  if(m4.deadline==="硬截止"){
    if(m4.deadlineKnown==="当天"){if(m4.deadlineKnownTimeUnknown)m4.deadlineKnownTime="NA_u";else if(["NA_s","NA_u"].includes(m4.deadlineKnownTime))m4.deadlineKnownTime=null;}
    else{m4.deadlineKnown=m4.deadlineKnown==="提前"?"提前":null;m4.deadlineKnownTime=m4.deadlineKnown?"NA_s":null;m4.deadlineKnownTimeUnknown=null;}
  }else{
    if(present(m4.deadline)){m4.deadlineKnown="NA_s";m4.deadlineKnownTime="NA_s";}else{m4.deadlineKnown=null;m4.deadlineKnownTime=null;}
    m4.deadlineKnownTimeUnknown=null;
  }
  // 前一研究日睡下时仍在备班
  m2.prevStandbyOpen=v15OpenNow(out)||null;
  if(m2.prevStandbyOpen&&m2.calledIn==="是"){m2.prevStandbyEnd="NA_s";m2.prevStandbyEndUnknown=null;d.prevStandbyEnd=m2.calledInTime??null;d.prevStandbyEndSource="被叫班";}
  else if(m2.prevStandbyOpen&&m2.calledIn==="否"){if(m2.prevStandbyEndUnknown)m2.prevStandbyEnd="NA_u";else if(["NA_s","NA_u"].includes(m2.prevStandbyEnd))m2.prevStandbyEnd=null;d.prevStandbyEnd=m2.prevStandbyEnd??null;d.prevStandbyEndSource="交班";}
  else{m2.prevStandbyEnd=null;m2.prevStandbyEndUnknown=null;}
  const closed=v15ClosedPrevStandby(out),sleep=closed.length?v14MainSleep(out):null;
  if(sleep){
    const parts=[...v14WorkSegments(out),...closed].map(s=>({type:s.type,from:Math.max(s.iv.from,sleep.from),to:Math.min(s.iv.to,sleep.to)})).filter(x=>x.to>x.from).sort((a,b)=>a.from-b.from);
    let ms=0,run=null;for(const p of parts){if(!run||p.from>run.to){if(run)ms+=run.to-run.from;run={from:p.from,to:p.to};}else run.to=Math.max(run.to,p.to);}if(run)ms+=run.to-run.from;
    d.sleepWorkOverlapMinutes=Math.round(ms/60000);d.sleepWorkOverlapTypes=parts.length?[...new Set(parts.map(x=>x.type))].join("、"):"无";
  }
  if((m4.events||[]).length){m4.noStudyQuick=null;m4.noStudyQuickAt=null;}
  d.concernVsTask=v15SameText(out.m5?.currentConcern,m4.todayTask);
  clean();
  return out;
};

// ---------- 校验 ----------
const v15BaseValidate=validateDaily;
validateDaily=function(r){
  const c=v15BaseValidate(r);
  if(!usesV14(r))return c;
  v15WorkChecks(r,c);
  if(usesV15(r)){
    const m2=r.m2||{},m4=r.m4||{};
    (r.extensions?.workPeriods?.segments||[]).forEach((s,i)=>{
      if(s.openEnd!==true||!String(s.type||"").startsWith("备班"))return;
      c.errors=c.errors.filter(e=>!e.startsWith(`工作时段${i+1}起止尚不完整`));
      if(!backupDate(s.startDate)||!normalizeClockTime(s.start))c.errors.push(`工作时段${i+1}（备班）的开始时间未填写`);
    });
    if(m4.deadline==="硬截止"){
      if(!["提前","当天"].includes(m4.deadlineKnown))c.errors.push("M4 这个硬截止是什么时候知道的？（提前知道／当天才知道）");
      else if(m4.deadlineKnown==="当天"&&m4.deadlineKnownTime!=="NA_u"){
        if(!present(m4.deadlineKnownTime))c.errors.push("M4 当天几点知道的未填写（记不清勾“记不清”）");
        else if(timeToMinute(m4.deadlineKnownTime)===null)c.errors.push("M4 得知截止的时刻格式无效，请输入如1045或10:45");
      }
    }
    if(m2.prevStandbyOpen&&m2.calledIn==="否"&&m2.prevStandbyEnd!=="NA_u"){
      if(!present(m2.prevStandbyEnd))c.errors.push("M2 前一研究日的备班几点结束未填写（记不清勾“记不清”）");
      else if(timeToMinute(m2.prevStandbyEnd)===null)c.errors.push("M2 备班结束时间格式无效，请输入如0800或08:00");
    }
    if(m4.noStudyReason==="有机会未启动"&&m4.todayTask==="无")c.warnings.push("M4 早上写的“最想推进”是“无”，却选了“有机会未启动”：拖延只针对自己打算做的事。真没有打算做的事，就不算拖延（未学习原因改选“无机会”或“其他”，拖延选 NA_s）；如果有，把最想推进的那件事补上");
  }
  c.errors=[...new Set(c.errors)];c.warnings=[...new Set(c.warnings)];
  return c;
};

// ---------- 协议文本 ----------
const v15BaseText=formatDailyText;
formatDailyText=function(r,sessions=[]){
  let t=v15BaseText(r,sessions);
  if(!usesV15(r))return t;
  const m2=r.m2||{},m4=r.m4||{},d=r.derived||{},n=v15Index(r.date);
  if(n>1)t=t.replace(/^Day：.*$/m,s=>`${s}\n同日研究日：第 ${n} 个（同一天第 ${n} 次整觉醒来）`);
  t=t.replace(/^第一次可学习时刻：.*\n空闲窗口起点（自动）：.*\n窗口启动延迟（自动）：.*\n空闲窗口长度（自动）：.*$/m,()=>`第一次可学习时刻：${V14_STOP_TEXT}\n空闲窗口：本版不在记录器里推算，复盘时由原始时间计算（${CHANGE_ID_V15}）`);
  if(m4.deadline==="硬截止")t=t.replace(/^截止时间：.*$/m,s=>`${s}\n截止什么时候知道的：${m4.deadlineKnown==="提前"?"提前知道":m4.deadlineKnown==="当天"?`当天才知道，${asDisplay(m4.deadlineKnownTime)}`:"（缺失）"}`);
  if(m2.prevStandbyOpen&&!normalizeClockTime(d.prevStandbyEnd))t=t.replace(/^主睡眠与工作时段重叠（自动）：.*$/m,s=>`${s}（未计入前一研究日睡下时仍在的备班：结束时间未填或记不清）`);
  if(m2.prevStandbyOpen)t=t.replace(/^昨晚是否被强制叫班：.*$/m,s=>`${s}\n前一研究日睡下时仍在备班；备班结束（补记）：${d.prevStandbyEndSource==="被叫班"?`${asDisplay(d.prevStandbyEnd)}（被叫班）`:d.prevStandbyEndSource==="交班"?`${asDisplay(d.prevStandbyEnd)}（交班）`:"（缺失）"}`);
  if(m4.noStudyQuick)t=t.replace(/^全天未学习原因：.*$/m,s=>`${s}\n一键填写：${m4.noStudyQuick}（${m4.noStudyQuickAt?formatDateTime(m4.noStudyQuickAt):"时间缺失"}）`);
  (r.extensions?.workPeriods?.segments||[]).forEach((s,i)=>{
    if(s.openEnd!==true||!String(s.type||"").startsWith("备班"))return;
    t=t.replace(new RegExp(`^${i+1}\\. (备班（[^）]+）)｜(\\S+ \\S+)～.*$`,"m"),(_,a,b)=>`${i+1}. ${a}｜${b}～睡下时仍在备班（结束见下一研究日起床卡）`);
  });
  return t;
};

// ---------- 导出 ----------
const v15BaseCsv=makeCsvFiles;
makeCsvFiles=function(data){
  const files=v15BaseCsv(data);
  const finals=new Map((data.daily||[]).filter(r=>r?.date).map(r=>[r.date,r])),drafts=new Map((data.drafts||[]).filter(r=>r?.date).map(r=>[r.date,r]));
  // 最新一版：同一研究日既有正式记录又有草稿时，草稿较新（正式保存会删去草稿）。
  const keys=[...new Set([...finals.keys(),...drafts.keys()])].sort(),latest=keys.map(k=>drafts.get(k)||finals.get(k));
  files["research_days.csv"]=rowsToCsv(["research_key","calendar_date","same_date_index","day","day_source","protocol_version","has_final","has_draft","latest_status","created_at","latest_updated_at","final_submitted_at"],
    keys.map((k,i)=>{const r=latest[i];return {research_key:k,calendar_date:v15Cal(k),same_date_index:v15Index(k),day:r.day,day_source:r.dayNumbering?.source||null,protocol_version:r.protocolVersion,has_final:finals.has(k),has_draft:drafts.has(k),latest_status:r.status,created_at:r.createdAt||null,latest_updated_at:r.updatedAt||null,final_submitted_at:finals.get(k)?.submittedAt||null};}));
  const flat=latest.map(r=>({research_key:r.date,calendar_date:v15Cal(r.date),same_date_index:v15Index(r.date),...flattenDaily(r)}));
  files["daily_latest.csv"]=rowsToCsv(unionHeaders(flat),flat);
  const vers=(data.revisions||[]).filter(x=>x?.reason===V15_VERSION_REASON).sort((a,b)=>(a.archivedAt||"").localeCompare(b.archivedAt||"")).map(x=>({research_key:x.date,calendar_date:v15Cal(x.date),day:x.snapshot?.day,saved_at:x.archivedAt,saved_status:x.savedStatus||x.snapshot?.status,error_count:x.errorCount,warning_count:x.warningCount,protocol_version:x.snapshot?.protocolVersion,revision_id:x.id}));
  files["save_versions.csv"]=rowsToCsv(["research_key","calendar_date","day","saved_at","saved_status","error_count","warning_count","protocol_version","revision_id"],vers);
  files["protocol_change_1.5.txt"]=V15_CHANGE_LOG_TEXT;
  files["README.txt"]=(files["README.txt"]||"")+"\r\n协议 v1.5：同一天第二个研究日的键是 YYYY-MM-DD-2（第三个 -3……）；各 CSV 的 date / research_date 列就是这个键，research_days.csv 列出每个研究日的键、日历日期、同日序号、Day 与状态。daily.csv 仍只含正式记录；daily_latest.csv 是每个研究日的最新一版（有草稿取草稿），v1.5 保存不再被拦，未完整的研究日只在这里和 JSON 里。save_versions.csv 是每次按“保存”留下的版本索引，完整内容在 JSON 备份的 revisions 里（reason＝本人保存（版本））。v1.5 不在记录器里推算空闲窗口（derived_window* 为空），复盘时由原始时间离线计算。\r\n";
  return files;
};

// ---------- 保存：永不被拦、每次留版本 ----------
const V15_CONTENT_KEYS=["day","dayNumbering","status","protocolVersion","m1","m2","m3","m4","m5","m6","m7","m8","extensions"];
function v15SameContent(a,b){return !!a&&!!b&&V15_CONTENT_KEYS.every(k=>sameBackupValue(a[k]??null,b[k]??null));}
async function v15UnchangedFinal(check){
  try{
    await waitForDraftSaves();
    const [fin,dr]=await Promise.all([dbGet("daily",currentDate),dbGet("drafts",currentDate)]);
    if(!fin||dr||!v15SameContent(fin,{...readDailyForm(),status:"final"}))return false;
    dirty=false;setSaveState("saved","已保存 · 完整（没有新改动）");showValidation(check);toast("没有新改动，正式记录保持不变");
    return true;
  }catch(e){console.error(e);return false;}
}
async function v15AddVersion(record,check){
  try{
    const prior=await new Promise((res,rej)=>{const tx=db.transaction("revisions","readonly"),req=tx.objectStore("revisions").index("date").getAll(record.date);req.onsuccess=()=>res(req.result||[]);req.onerror=()=>rej(req.error);});
    const last=prior.filter(x=>x.reason===V15_VERSION_REASON).sort((a,b)=>(b.archivedAt||"").localeCompare(a.archivedAt||""))[0];
    if(last&&v15SameContent(last.snapshot,record))return null;
    const at=nowIso();
    await dbPut("revisions",{id:uid("rev"),date:record.date,revision:record.revision||0,archivedAt:at,reason:V15_VERSION_REASON,savedStatus:record.status,errorCount:check?.errors?.length??null,warningCount:check?.warnings?.length??null,snapshot:deepClone(record)});
    return v14Clock(Date.parse(at));
  }catch(e){console.error(e);toast("记录已保存；这一版快照没有写入");return null;}
}
async function v15SaveIncomplete(check,why=null){
  const ok=await saveDraft();
  if(!ok){setSaveState("error","保存尚未确认，请先保留文字");return false;}
  const vt=await v15AddVersion(deepClone(currentRecord),check);
  const n=check.errors.length;
  setSaveState("saved",`已保存 · 还差 ${n} 项${why?`（${why}）`:""}${vt?` · 版本 ${vt}`:""}`);
  showValidation(check);
  toast(why?`已保存；${why}`:`已保存；还差 ${n} 项，点下方提示可直接跳过去`);
  return true;
}

// ---------- 提示可点击跳转 ----------
const V15_JUMP_ALIASES=[[/有机会未启动时，拖延程度/,"m4.procrastination"],[/计划状态/,"m4.planStatus"],[/想做程度和把握/,"m4.taskValue"],[/睡眠底线达成/,"m8.sleepFloor"],[/执行意向/,"m8.intention"],[/手机规则/,"m8.phoneRule"],[/效率下降时间/,"m7.dropTime"]];
function v15LabelCore(el){const n=[...el.childNodes].find(x=>x.nodeType===3&&x.textContent.trim());return (n?n.textContent:el.textContent).replace(/\s+/g,"").trim();}
function v15FindTarget(msg){
  let m;
  for(const [re,name] of V15_JUMP_ALIASES)if(re.test(msg)){const f=form.querySelector(`[name="${name}"]`)?.closest(".field");if(f&&!f.closest(".hidden"))return f;}
  if((m=msg.match(/学习段(\d+)/)))return $("eventList")?.children[Number(m[1])-1]||$("eventList");
  if((m=msg.match(/工作时段(\d+)/)))return $("workPeriodList")?.children[Number(m[1])-1]||$("workPeriodModule");
  if(/工作时段|“上班”/.test(msg))return $("workPeriodModule");
  if(/正在计时/.test(msg))return $("segmentPanel");
  if(/补充睡眠/.test(msg))return $("napConfirmBox")||$("napList");
  if(/叫班|备班几点结束|备班结束/.test(msg))return $("calledInField");
  if(/记录负担/.test(msg))return $("burdenField");
  if(/硬截止是什么时候知道|几点知道|得知截止/.test(msg))return $("deadlineKnownField");
  if(/有机会未启动|全天未学习/.test(msg))return $("noStudyField");
  if(/晨间预测/.test(msg))return $("predField");
  const mod=(msg.match(/^(M\d)/)||[])[1];
  const phrase=msg.replace(/^M\d\s*/,"").replace(/(未填写|格式无效|还没|需|请|：|（|，|时，|选“).*$/,"").replace(/\s+/g,"");
  const scope=mod?document.querySelector(`#dailyForm details[data-module="${mod.toLowerCase()}"]`):null;
  for(const it of document.querySelectorAll("#dailyForm .mood-item"))if(it.querySelector(".mood-name")?.textContent.trim()===phrase)return it;
  let best=null,score=0;
  for(const lab of document.querySelectorAll("#dailyForm .field-label")){
    const field=lab.closest(".field");if(!field||field.closest(".hidden"))continue;
    const core=v15LabelCore(lab);if(core.length<2||!phrase)continue;
    let s=0;if(core===phrase)s=1000;else if(phrase.includes(core))s=core.length*2;else if(core.includes(phrase))s=phrase.length*2-1;
    if(s&&scope&&scope.contains(field))s+=100;
    if(s>score){score=s;best=field;}
  }
  return best||scope;
}
function v15InWakeCard(el){return !!el?.closest?.('#dailyForm > details.section[data-module="m2"]');}
function v15Jump(msg){
  const el=v15FindTarget(msg);if(!el){toast("没找到对应的题，请在页面里找一下");return null;}
  if(document.body.classList.contains("wake-card")&&!v15InWakeCard(el))v13SetWake(false);
  let p=el.parentElement;while(p){if(p.tagName==="DETAILS")p.open=true;p=p.parentElement;}
  if(el.tagName==="DETAILS")el.open=true;
  el.scrollIntoView({behavior:"smooth",block:"center"});
  el.classList.remove("v15-flash");void el.offsetWidth;el.classList.add("v15-flash");
  setTimeout(()=>el.classList.remove("v15-flash"),1800);
  return el;
}
const v15BaseShowValidation=showValidation;
showValidation=function(v){
  const box=$("validationBox");if(!box)return;
  if(document.body.classList.contains("wake-card")&&usesV14(currentRecord)&&(v.errors.length||v.warnings.length)){
    // 起床卡里只列起床卡上的题；白天、晚上的题只报个数，关掉起床卡或晚上保存时逐项列出。
    const inWake=x=>v15InWakeCard(v15FindTarget(x)),now=v.errors.filter(inWake),warn=v.warnings.filter(inWake),later=v.errors.length-now.length;
    box.className=`validation show ${now.length?"error":"warning"}`;
    box.innerHTML=`<strong>${now.length?`起床卡还差 ${now.length} 项`:"起床卡已填完"}</strong>${now.length?`<ul>${now.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}${warn.length?`<div style="margin-top:8px"><strong>提醒：</strong></div><ul>${warn.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}${later?`<div class="v15-later">其余 ${later} 项是白天和晚上的题，到时再填；关掉起床卡或晚上保存时会一项项列出。</div>`:""}`;
    box.scrollIntoView({behavior:"smooth",block:"center"});
  }else v15BaseShowValidation(v);
  if(!box.innerHTML)return;
  box.querySelectorAll("li").forEach(li=>{
    const msg=li.textContent;li.classList.add("v15-jump");li.setAttribute("role","button");li.tabIndex=0;
    li.onclick=()=>v15Jump(msg);li.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();v15Jump(msg);}};
  });
  const hint=document.createElement("div");hint.className="v15-jump-hint";hint.textContent="点任一条，直接跳到那一题";box.appendChild(hint);
};

// ---------- 一键“本段没学” ----------
function v15QuickNoStudy(kind){
  if(!usesV15(currentRecord))return;
  if($("eventList").children.length){toast("已经有学习段，不能一键填“没学”");return;}
  const a=settings.activeSegment;if(a&&a.researchDate===currentDate){toast("还有一段正在计时，先结束它");return;}
  if(document.body.classList.contains("wake-card"))v13SetWake(false);
  let focus;
  if(kind==="没机会"){
    setRadio("m4.noStudyReason","无机会");
    const ah=form.querySelector('[name="m4.availableHours"]');if(ah)ah.value="0";
    setRadio("m4.deadline","NA_s");setRadio("m4.procrastination","NA_s");
    if(!radioValue("m4.planStatus"))setRadio("m4.planStatus","NA_s");
    const sel=form.querySelector('select[name="m4.lossPrimary"]');
    if(sel&&!sel.value&&workPeriodRows.some(x=>WORK_PERIOD_TYPES.includes(x.type)))sel.value="工作";
    focus=form.querySelector('select[name="m4.lossSecondary"]')?.closest(".field")||form.querySelector('[name="m4.confidence"]')?.closest(".field");
  }else{
    setRadio("m4.noStudyReason","有机会未启动");
    focus=form.querySelector('[name="m4.procrastination"]')?.closest(".field");
  }
  form.querySelector('[name="m4.noStudyQuick"]').value=kind;form.querySelector('[name="m4.noStudyQuickAt"]').value=nowIso();
  markModule("m4");applyBranchUI();onDailyChanged();
  if(focus){focus.scrollIntoView({behavior:"smooth",block:"center"});focus.classList.add("v15-flash");setTimeout(()=>focus.classList.remove("v15-flash"),1800);}
  toast(kind==="没机会"?"已一键填好；次要流失来源和学习可信度请自己点":"已记“有机会没启动”；请打拖延程度和可学习时间");
}
$("wakeCardToggle").addEventListener("click",()=>setTimeout(()=>{if($("validationBox").classList.contains("show")&&currentRecord&&usesV14(currentRecord))showValidation(validateDaily(readDailyForm()));},0));
$("quickNoChance").onclick=()=>v15QuickNoStudy("没机会");
$("quickNoStart").onclick=()=>v15QuickNoStudy("有机会没启动");

// ---------- 研究日入口 ----------
let v15Latest=null;
async function v15RefreshLatest(){
  try{if(db){const [f,d]=await Promise.all([dbAll("daily"),dbAll("drafts")]);v15Latest=[...f,...d].map(x=>x?.date).filter(v15ValidKey).sort().at(-1)||null;}}
  catch(e){console.error(e);}
  refreshResearchDayEntry();
}
function v15LatestKnown(){return [v15Latest,currentDate].filter(v15ValidKey).sort().at(-1)||null;}
const v15BaseRefreshEntry=refreshResearchDayEntry;
refreshResearchDayEntry=function(){
  const box=$("researchDayResumeNotice"),text=$("researchDayResumeText"),button=$("startTodayResearchDay"),newBtn=$("v15NewDay");
  if(!box||!text||!button||!newBtn)return;
  const today=todayInZone();
  if(today<V15_START_DATE){newBtn.classList.add("hidden");v15BaseRefreshEntry();return;}
  const busy=researchDayEntryBusy||!!(importBusy||maintenanceBusy||navigationBusy||projectsBusy||cogRun||dayNumberConfirmBusy);
  const latest=v15LatestKnown(),cal=v15Cal(currentDate),older=!!currentDate&&!!latest&&currentDate<latest;
  const show=!!currentDate&&(older||cal<today);
  box.classList.toggle("hidden",!show);newBtn.classList.toggle("hidden",!(currentDate&&!older&&cal===today));
  button.disabled=busy;newBtn.disabled=busy;
  if(!show)return;
  const draft=currentRecord?.status==="draft";
  if(older){
    text.textContent=`你正在看较早的研究日 ${v15Label(currentDate)}${draft?"（草稿）":""}；最新的研究日是 ${v15Label(latest)}。${dirty?"本页还有未确认保存的输入。":""}`;
    button.textContent=`回到最新的研究日（${v15Label(latest)}）`;
  }else{
    text.textContent=`当前仍是 ${v15Label(currentDate)}${draft?"（已恢复草稿）":""}，本地今天是 ${today}。${dirty?"本页还有未确认保存的输入。":""}整觉醒来才开始新的研究日：躺下时你认定“今天到此结束”的那一觉，睡了多久、有没有被叫班都不影响；夜班前预睡、眯一会儿不算。还没睡过整觉就继续当前页。`;
    button.textContent=`整觉醒来 → 开始今日（${today}）`;
  }
};
async function v15OpenNext({ask=false}={}){
  if(researchDayEntryBusy||importBusy||maintenanceBusy||navigationBusy||projectsBusy||cogRun||dayNumberConfirmBusy){toast("请先完成当前保存、编号确认或测量");return false;}
  if(!db||!currentRecord||!currentDate){toast("本机资料尚未就绪，不能切换研究日");return false;}
  researchDayEntryBusy=true;refreshResearchDayEntry();
  try{
    if(dirty){clearTimeout(draftTimer);const saved=await saveDraft();if(!saved||dirty){toast("当前输入尚未保存，已停止切换研究日");return false;}}
    const today=todayInZone(),[finals,drafts]=await Promise.all([dbAll("daily"),dbAll("drafts")]);
    const keys=[...finals,...drafts].map(x=>x?.date).filter(v15ValidKey).sort();
    v15Latest=keys.at(-1)||null;
    const latest=[...keys,currentDate].sort().at(-1);
    let target=null,mode="new";
    if(!ask&&currentDate<latest){target=latest;mode="back";}
    else if(!ask&&v15Cal(currentDate)>=today){refreshResearchDayEntry();return true;}
    else{
      if(v15Cal(latest)>today){toast("手机日期早于最新的研究日，请先核对日期");return false;}
      const maxN=Math.max(0,...[...keys,currentDate].filter(k=>v15Cal(k)===today).map(v15Index));
      if(maxN>=9){toast("同一天最多 9 个研究日");return false;}
      target=maxN===0?today:`${today}-${maxN+1}`;
      if(ask){
        const ok=await askDialog("开新的研究日？",`<p>刚才那一觉，躺下时你认定“今天到此结束”了吗？</p><p><strong>是</strong> → 开新的研究日 <strong>${esc(v15Label(target))}</strong>。这一觉就是新研究日的主睡眠，睡了多久、有没有被叫班，都照实记。</p><p><strong>只是眯一会儿</strong>（夜班前预睡、白天小睡）→ 点“取消”，留在当前研究日，在 M2 加一段补充睡眠。</p>${maxN>0?`<p>今天已经有研究日 ${esc(v15Label(maxN===1?today:`${today}-${maxN}`))}，新的这个记为同日第 ${maxN+1} 个。</p>`:""}<p>新编号沿最近本人确认的记录接续，第一次保存时请本人确认。</p>`,{ok:"是，开新研究日"});
        if(!ok)return false;
      }
    }
    const loaded=await loadDate(target,{remember:true});
    if(loaded){switchTab("daily");window.scrollTo({top:0,behavior:"smooth"});toast(mode==="back"?`已回到最新的研究日 ${v15Label(target)}`:v15Index(target)>1?`已打开同日第 ${v15Index(target)} 个研究日`:"已打开今日研究日；新编号第一次保存时请本人确认");}
    return loaded;
  }catch(e){console.error(e);toast("新的研究日尚未打开，当前输入保留");return false;}
  finally{researchDayEntryBusy=false;refreshResearchDayEntry();}
}
const v15BaseStartToday=startTodayResearchDay;
startTodayResearchDay=async function(){return todayInZone()<V15_START_DATE?v15BaseStartToday():v15OpenNext({ask:false});};
$("v15NewDay").onclick=()=>v15OpenNext({ask:true});
handleResearchDateChange=async function(next){
  const previous=currentDate;if(!next){$("researchDate").value=v15Cal(previous);return;}if(next===previous)return;
  const [draft,final]=await Promise.all([dbGet("drafts",next),dbGet("daily",next)]);
  if(!draft&&!final&&previous&&dayDiff(next,previous)>0){
    const body=next>=V15_START_DATE?
      `<p>将从 <strong>${esc(v15Label(previous))}</strong> 切换到 <strong>${esc(next)}</strong>。</p><p>只有整觉醒来、${esc(next)}确实是醒来日期时才确认：整觉＝躺下时你认定“今天到此结束”的那一觉，睡了多久、有没有被叫班都照实记；夜班前预睡、眯一会儿不算。跨过00:00本身不构成新研究日。</p><p>同一天第二次整觉醒来，请用日期栏的“整觉醒来·开新研究日”。</p><p>新编号沿最近本人确认的记录接续，仍须本人确认；不补造漏日，已有记录保留原编号。</p>`:
      `<p>将从 <strong>${esc(previous)}</strong> 切换到 <strong>${esc(next)}</strong>。</p><p>只有已经完成下一次主睡眠、${esc(next)}确实是醒来日期时才确认。跨过00:00本身不构成新研究日。夜班前的预睡（即使≥3小时）、被叫班打断且不足3小时的睡眠，醒来都不算。</p><p>新编号优先沿最近本人确认的记录接续，仍须本人确认；不补造漏日，已有记录保留原编号。</p>`;
    const ok=await askDialog("开始新的研究日?",body,{ok:"确认已醒来"});
    if(!ok){$("researchDate").value=v15Cal(previous);return;}
  }
  await loadDate(next,{remember:true});
};
const v15BaseHistory=renderDailyHistory;
renderDailyHistory=async function(){const out=await v15BaseHistory();v15RefreshLatest();return out;};

// ---------- 界面 ----------
const V15_CALLED_HINT=$("calledInHint")?.textContent||"";
function v15Displays(){
  const n=v15Index(currentDate),badge=$("v15KeyBadge");
  if(badge){badge.textContent=n>1?`同日第 ${n} 个研究日`:"";badge.classList.toggle("hidden",n<2);}
  const open=usesV15(currentRecord)&&v15OpenNow(currentRecord);
  $("prevStandbyEndRow")?.classList.toggle("hidden",!(open&&radioValue("m2.calledIn")==="否"));
  const hint=$("calledInHint");if(hint)hint.textContent=open?"前一研究日睡下时还在备班：被叫了就选“被叫了”填时间（这就是备班结束），再把那段上班加到 M1；没被叫，就在下面填备班几点结束（交班）。":V15_CALLED_HINT;
  const unk=form.querySelector('[name="m2.prevStandbyEndUnknown"]'),ti=form.querySelector('[name="m2.prevStandbyEnd"]');if(unk&&ti)ti.disabled=unk.checked;
}
const v15BaseDerivedUI=updateDerivedUI;
updateDerivedUI=function(r){v15BaseDerivedUI(r);v15Displays();};
const v15BasePopulate=populateDaily;
populateDaily=function(r){v15BasePopulate(r);v15Displays();refreshResearchDayEntry();v15RefreshLatest();};
const v15BaseBranch=applyBranchUI;
applyBranchUI=function(){
  v15BaseBranch();
  const v15=usesV15(currentRecord),v14=usesV14(currentRecord);
  document.querySelectorAll(".v15-only").forEach(x=>x.classList.toggle("hidden",!v15));
  document.querySelectorAll(".pre-v15").forEach(x=>x.classList.toggle("hidden",v15||(x.classList.contains("v14-only")&&!v14)));
  if(!v15)document.querySelectorAll(".v15-cond").forEach(x=>x.classList.add("hidden"));
  $("saveDay").textContent=v14?"保存（每次留一个版本）":"正式保存本日";
  if(v15){
    $("windowBlock")?.classList.add("hidden");
    $("recordProtocolNote").textContent="本日协议 v1.5（第二阶段·基线冻结至 2027-03-01）· 研究日＝两次整觉之间醒着的那一段；保存随时可按，每次留一个版本；有缺口时点提示直接跳过去。";
    const dl=radioValue("m4.deadline");
    $("deadlineKnownField").classList.toggle("hidden",dl!=="硬截止");
    $("deadlineKnownTimeRow").classList.toggle("hidden",!(dl==="硬截止"&&radioValue("m4.deadlineKnown")==="当天"));
    const unk=form.querySelector('[name="m4.deadlineKnownTimeUnknown"]'),ti=form.querySelector('[name="m4.deadlineKnownTime"]');if(unk&&ti)ti.disabled=unk.checked;
    $("noStudyQuick").classList.toggle("hidden",$("eventList").children.length>0);
  }
  v15Displays();
};
for(const n of ["m2.confidence","m4.confidence","m5.confidence","m7.confidence"]){
  const f=form.querySelector(`[name="${n}"]`)?.closest(".field");if(!f)continue;
  const h=document.createElement("div");h.className="hint v15-only hidden";h.style.marginTop="6px";h.textContent="平时照常打；只有这一块明显是靠猜的时候，才往下调。";f.appendChild(h);
}

// ---- 协议 v1.5.1（冻结期口径修补；PLO-CHG-20261220-01）----
// 题目、选项、分值、编码不变。只在 usesV151 时改变口径相关的提示、预填与校验；
// D69 起止时间自动判断前一日、D73 时段晚于保存时刻的提醒、回到顶部／底部按钮对所有记录的界面生效，不改旧记录的数据与文本。
const usesV151=r=>r?.protocolVersion==="1.5.1";
const V151_CHANGE_LOG_TEXT=`PLO 协议 v1.5.1｜${CHANGE_ID}（冻结期口径修补）
APP ${APP_VERSION}；每日协议 1.5 → 1.5.1；题目、选项、分值、编码不变；认知任务仍为 2.0.0；数据结构仍为 2。
生效点：日期在 ${V151_START_DATE} 及以后新建的研究日采用 v1.5.1；更早的研究日保留原协议，文本逐字不变。
依据：两周复盘（Day144–156）与本人 12-19 的决定（D69–D74）；理由见知识库《2026-12-19 PLO两周复盘（Day144–156）·数据对齐》与《2026-12-19 PLO填写手册补充（v1.5.1口径）》。冻结仍到 2027-03-01；本次属冻结期允许的口径问题与大 bug 修补。
1. 主睡眠跨午夜（D69）：开始日期只按起止时间判断——开始晚于或等于结束，就是前一日开始。不再因手动选过一次而停止自动判断（Day155、156 因此被记成“当日”）。更早协议的记录若出现这种矛盾，标红提示。
2. 计划时长（D70）：“是否制定计划学习时间”的 NA_s 选项文字改为“没定时长”。定了要做什么、没定多长时间，选它。
3. 最想推进（D71）：只写学习或研究项目里打算做的事；看病、出行、调班、婚礼等生活事务不写在这里，有固定时刻的记进截止，占了时间的记进时间流失来源“生活”。
4. 机会、打算、拖延分开（D72）：
   没机会＝醒着的时间里没有连续 30 分钟以上、能学的空闲，或环境不允许学（如外单位不让学）。
   有机会没启动＝有连续 30 分钟以上的空闲、环境也允许，但没学；累了不想学、有人打扰但还能学都算这一类，累记进时间流失来源“恢复”。
   拖延只在当时打算学时打 1–5；本来没打算学就是 NA_s。“有机会未启动必须打 1–5”这一条停用；最想推进写“无”时，拖延预填 NA_s（可改）。
   一键按钮改名“没学：没机会”“没学：有机会没启动”，下附定义与例子。
5. 起床项补填（D74）：起床心情、起床精力在醒来 3 小时后才第一次打的，程序自动记 NA_u（不事后补猜；与晨间预测的 3 小时规则一致）。3 小时内打过的，之后修改不受影响。手册原句“醒后 30 分钟内填”冻结期内不改，记入 2027-03-01 候选清单。
6. 过夜时段的日期（D73）：工作时段的开始晚于保存时刻（还没发生）时黄色提醒：日期是不是写晚了一天？（Day139、142、152 三次过夜时段日期错一天。）
7. 界面：右下角加“回到顶部／到底部”按钮。
其余与 v1.5 相同。`;

// ---------- D69 主睡眠开始日期按起止时间判断 ----------
function v151WantOffset(m2){
  if(m2?.mainStatus!=="记录")return null;
  const s=timeToMinute(m2.mainStart),e=timeToMinute(m2.mainEnd);
  return s===null||e===null?null:(s>=e?-1:0);
}
v14AutoOffset=function(){
  const s=timeToMinute(form.querySelector('[name="m2.mainStart"]')?.value),e=timeToMinute(form.querySelector('[name="m2.mainEnd"]')?.value);
  if(s===null||e===null)return;
  const sel=form.querySelector('[name="m2.mainStartOffset"]'),src=form.querySelector('[name="m2.mainStartOffsetSource"]'),want=s>=e?"-1":"0";
  if(sel&&sel.value!==want)sel.value=want;
  if(src)src.value="自动";
};
const v151BaseNormalize=normalizeBranches;
normalizeBranches=function(r){
  if(usesV151(r)&&r.m2){
    const want=v151WantOffset(r.m2);
    if(want!==null){r.m2.mainStartOffset=typeof r.m2.mainStartOffset==="number"?want:String(want);r.m2.mainStartOffsetSource="自动";}
  }
  return v151BaseNormalize(r)||r;
};

// ---------- 校验 ----------
function v151FutureChecks(r,c){
  const now=Date.now();
  (r.extensions?.workPeriods?.segments||[]).forEach((s,i)=>{
    const t=normalizeClockTime(s?.start),from=t&&backupDate(s.startDate)?Date.parse(`${s.startDate}T${t}:00+08:00`):NaN;
    if(Number.isFinite(from)&&from>now+15*60000)c.warnings.push(`工作时段${i+1}的开始（${s.startDate} ${normalizeClockTime(s.start)}）还没到：日期是不是写晚了一天？`);
  });
}
const v151BaseValidate=validateDaily;
validateDaily=function(r){
  const c=v151BaseValidate(r);
  if(!usesV14(r))return c;
  const m2=r.m2||{},want=v151WantOffset(m2),raw=m2.mainStartOffset;
  if(want!==null&&raw!==null&&raw!==undefined&&raw!==""&&Number(raw)!==want)c.errors.push(want===-1?"M2 主睡眠开始晚于结束，却记成“当日”开始：跨午夜应为“前一日”":"M2 主睡眠记成“前一日”开始会超过 24 小时：应为“当日”开始");
  v151FutureChecks(r,c);
  if(usesV151(r)){
    const m4=r.m4||{},task=String(m4.todayTask||"").trim(),p=m4.procrastination;
    c.errors=c.errors.filter(e=>e!=="M4 有机会未启动时，拖延程度请按感受选 1—5");
    c.warnings=c.warnings.filter(w=>!/拖延只针对自己打算做的事/.test(w));
    if(task==="无"&&["1","2","3","4","5"].includes(String(p)))c.warnings.push("M4 早上写的最想推进是“无”，拖延却打了分：这段空闲本来没打算学，拖延应为 NA_s；当时打算学才打 1–5");
    if(m4.noStudyReason==="有机会未启动"&&!(m4.events||[]).length&&p==="NA_s"&&task&&task!=="无")c.warnings.push("M4 早上写了最想推进的事，拖延却是 NA_s：当时打算学就打 1–5；确实没打算学就保留 NA_s");
  }
  c.errors=[...new Set(c.errors)];c.warnings=[...new Set(c.warnings)];
  return c;
};

// ---------- D74 起床项：醒来 3 小时后才第一次打 → NA_u ----------
const V151_WAKE_ITEMS=["m2.wakeMood","m2.wakeEnergy"];
function v151WakeDeadline(r){
  const end=timeToMinute(r?.m2?.mainEnd);
  if(r?.m2?.mainStatus!=="记录"||end===null)return null;
  const ms=Date.parse(`${v15Cal(r.date)}T00:00:00+08:00`);return Number.isFinite(ms)?ms+(end+180)*60000:null;
}
$("dailyForm").addEventListener("change",e=>{
  const name=e.target?.name||"";
  if(isPopulating||!V151_WAKE_ITEMS.includes(name)||!usesV151(currentRecord))return;
  if(!/^[1-5]$/.test(String(e.target.value)))return;
  const at=form.querySelector('[name="m2.wakeRatedAt"]'),prev=Date.parse(at?.value||""),deadline=v151WakeDeadline(readDailyForm());
  if(Number.isFinite(prev)&&(!deadline||prev<=deadline))return;
  if(deadline&&Date.now()>deadline){
    setRadio(name,"NA_u");toast("醒来已超过 3 小时：起床心情／精力按规则记 NA_u，不事后补猜");
    setTimeout(()=>{markModule("m2");applyBranchUI();onDailyChanged();},0);
  }else if(at&&!Number.isFinite(prev))at.value=nowIso();
});
const v151WakeNormalize=normalizeBranches;
normalizeBranches=function(r){
  const out=v151WakeNormalize(r)||r,m2=out.m2;
  if(!m2)return out;
  if(!usesV151(out)){if(m2.wakeRatedAt===null||m2.wakeRatedAt===undefined||m2.wakeRatedAt==="")delete m2.wakeRatedAt;return out;}
  const rated=Date.parse(m2.wakeRatedAt||""),deadline=v151WakeDeadline(out);
  if(Number.isFinite(rated)&&deadline&&rated>deadline)for(const k of ["wakeMood","wakeEnergy"])if(/^[1-5]$/.test(String(m2[k])))m2[k]="NA_u";
  if(!/^[1-5]$/.test(String(m2.wakeMood))&&!/^[1-5]$/.test(String(m2.wakeEnergy)))m2.wakeRatedAt=null;
  if(m2.wakeRatedAt===null||m2.wakeRatedAt===undefined||m2.wakeRatedAt==="")delete m2.wakeRatedAt;
  return out;
};

// ---------- 导出 ----------
const v151BaseCsv=makeCsvFiles;
makeCsvFiles=function(data){
  const files=v151BaseCsv(data);
  files["protocol_change_1.5.1.txt"]=V151_CHANGE_LOG_TEXT;
  files["README.txt"]=(files["README.txt"]||"")+"协议 v1.5.1：题目与编码不变；口径修补见 protocol_change_1.5.1.txt（机会、打算、拖延分开；最想推进只写学习／研究项目；主睡眠开始日期按起止时间自动判断）。\r\n";
  return files;
};

// ---------- D72 一键按钮与拖延预填 ----------
function v151NoIntention(){return form.querySelector('[name="m4.todayTask"]')?.value.trim()==="无";}
function v151PrefillProcrastination(){
  if(!usesV151(currentRecord)||radioValue("m4.procrastination"))return false;
  if(radioValue("m4.noStudyReason")!=="有机会未启动"||$("eventList").children.length||!v151NoIntention())return false;
  setRadio("m4.procrastination","NA_s");markModule("m4");return true;
}
const v151BaseQuick=v15QuickNoStudy;
v15QuickNoStudy=function(kind){
  v151BaseQuick(kind);
  if(usesV151(currentRecord)&&kind==="有机会没启动"&&v151PrefillProcrastination()){applyBranchUI();onDailyChanged();toast("已记“有机会没启动”；最想推进是“无”，拖延已预填 NA_s（可改）；请填可学习时间");}
  else if(usesV151(currentRecord)&&kind==="有机会没启动")toast("已记“有机会没启动”；当时打算学就给拖延打 1–5，没打算学选 NA_s；再填可学习时间");
};
$("dailyForm").addEventListener("change",e=>{
  const n=e.target?.name||"";
  if((n==="m4.noStudyReason"||n==="m4.todayTask")&&!isPopulating&&v151PrefillProcrastination()){applyBranchUI();onDailyChanged();}
});

// ---------- 界面 ----------
const V151_QUICK_LABELS=[$("quickNoChance").textContent,$("quickNoStart").textContent];
const v151BaseDerivedUI=updateDerivedUI;
updateDerivedUI=function(r){
  v151BaseDerivedUI(r);
  if(usesV151(currentRecord))$("offsetAutoHint").textContent="开始日期按起止时间自动判断：开始晚于结束＝前一日开始";
};
const v151BaseBranch=applyBranchUI;
applyBranchUI=function(){
  v151BaseBranch();
  const v151=usesV151(currentRecord);
  document.querySelectorAll(".v151-only").forEach(x=>x.classList.toggle("hidden",!v151));
  document.querySelectorAll(".pre-v151").forEach(x=>x.classList.toggle("hidden",v151));
  $("quickNoChance").textContent=v151?"没学：没机会":V151_QUICK_LABELS[0];
  $("quickNoStart").textContent=v151?"没学：有机会没启动":V151_QUICK_LABELS[1];
  const sel=form.querySelector('[name="m2.mainStartOffset"]');if(sel)sel.disabled=v151;
  if(v151){
    $("offsetAutoHint").textContent="开始日期按起止时间自动判断：开始晚于结束＝前一日开始";
    $("recordProtocolNote").textContent="本日协议 v1.5.1（冻结期口径修补，12-20 起）· 没学先看机会（连续 30 分钟以上能学的空闲），再看打算；拖延只针对打算学的事。主睡眠开始日期按起止时间自动判断。";
  }
};
$("v151Top").onclick=()=>window.scrollTo({top:0,behavior:"smooth"});
$("v151Bottom").onclick=()=>window.scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"});

configurePhoneEntry();
init();

