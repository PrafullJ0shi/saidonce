package saidonce

import "testing"

func TestSetUpdateClearAndRender(cur realm, t *testing.T) {
	lines = nil
	indexOf = map[string]int{}

	SetLine(cross(cur), "Opening the tavern at dusk.")
	if LineCount() != 1 {
		t.Fatalf("count: got %d want 1", LineCount())
	}
	author := ""
	for _, e := range lines {
		if e.text == "Opening the tavern at dusk." {
			author = e.author
		}
	}
	if author == "" {
		t.Fatalf("author was not recorded")
	}
	if LineOf(author) != "Opening the tavern at dusk." {
		t.Fatalf("LineOf: %q", LineOf(author))
	}

	SetLine(cross(cur), "Staying open until ten.")
	if LineCount() != 1 {
		t.Fatalf("update should keep one line, got %d", LineCount())
	}
	if LineOf(author) != "Staying open until ten." {
		t.Fatalf("updated LineOf: %q", LineOf(author))
	}

	page := Render("")
	if !contains(page, "Staying open until ten.") {
		t.Fatalf("Render missing text: %q", page)
	}
	if !contains(page, author) {
		t.Fatalf("Render missing author: %q", page)
	}

	ClearLine(cross(cur))
	if LineCount() != 0 {
		t.Fatalf("cleared count: got %d", LineCount())
	}
	if LineOf(author) != "" {
		t.Fatalf("cleared LineOf: %q", LineOf(author))
	}

	empty := Render("")
	if !contains(empty, "No lines have been posted yet.") {
		t.Fatalf("empty Render: %q", empty)
	}
}

func contains(s, sub string) bool {
	for i := 0; i+len(sub) <= len(s); i++ {
		if s[i:i+len(sub)] == sub {
			return true
		}
	}
	return false
}
