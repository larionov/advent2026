// Package lib holds the helpers shared by all days; util.ts is its TypeScript twin.
package lib

import (
	"io"
	"os"
	"regexp"
	"strconv"
	"strings"
)

// Loc is comparable, so it works directly as a map key.
type Loc struct{ R, C int }

var intRe = regexp.MustCompile(`-?\d+`)

func Check(err error) {
	if err != nil {
		panic(err)
	}
}

func ReadInput() string {
	data, err := io.ReadAll(os.Stdin)
	Check(err)
	return strings.TrimRight(strings.ReplaceAll(string(data), "\r", ""), "\n")
}

func Lines(s string) []string { return strings.Split(s, "\n") }

func ToGrid(s string) [][]byte {
	ls := Lines(s)
	grid := make([][]byte, len(ls))
	for i, l := range ls {
		grid[i] = []byte(l)
	}
	return grid
}

func (l Loc) Neighbors4() [4]Loc {
	return [4]Loc{
		{l.R - 1, l.C},
		{l.R, l.C - 1},
		{l.R, l.C + 1},
		{l.R + 1, l.C},
	}
}

func (l Loc) Neighbors8() [8]Loc {
	return [8]Loc{
		{l.R - 1, l.C - 1},
		{l.R - 1, l.C},
		{l.R - 1, l.C + 1},
		{l.R, l.C - 1},
		{l.R, l.C + 1},
		{l.R + 1, l.C - 1},
		{l.R + 1, l.C},
		{l.R + 1, l.C + 1},
	}
}

func InBounds[T any](grid [][]T, l Loc) bool {
	return 0 <= l.R && l.R < len(grid) && 0 <= l.C && l.C < len(grid[l.R])
}
