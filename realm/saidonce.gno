package saidonce

const maxBytes = 256

type entry struct {
	author string
	text   string
}

var (
	lines    []entry
	indexOf  = map[string]int{} // author -> index in lines, 1-based
)

func SetLine(cur realm, text string) {
	if text == "" {
		panic("empty line")
	}
	if len(text) > maxBytes {
		panic("line longer than 256 bytes")
	}
	author := cur.Previous().Address().String()
	if i, ok := indexOf[author]; ok {
		lines[i-1].text = text
		return
	}
	lines = append(lines, entry{author: author, text: text})
	indexOf[author] = len(lines)
}

func ClearLine(cur realm) {
	author := cur.Previous().Address().String()
	i, ok := indexOf[author]
	if !ok {
		panic("no line is set")
	}
	// Keep display order stable: blank the slot but remember the author
	// so a later SetLine updates the same row.
	lines[i-1].text = ""
}

func LineOf(author string) string {
	i, ok := indexOf[author]
	if !ok {
		return ""
	}
	return lines[i-1].text
}

func LineCount() int {
	n := 0
	for _, e := range lines {
		if e.text != "" {
			n++
		}
	}
	return n
}

func Render(_ string) string {
	out := "# saidonce\n\n"
	out += "Each address may post one public line, at most 256 bytes. There is no fee.\n\n"
	shown := 0
	for _, e := range lines {
		if e.text == "" {
			continue
		}
		shown++
		out += "- **" + e.author + "**\n\n  " + e.text + "\n\n"
	}
	if shown == 0 {
		out += "_No lines have been posted yet._\n"
	}
	return out
}
