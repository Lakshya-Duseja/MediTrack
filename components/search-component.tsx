"use client"

import { useState } from "react"
import { Search, X, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

interface SearchResult {
  id: string
  type: "patient" | "doctor" | "record" | "hospital"
  name: string
  details: string
  tags?: string[]
}

export function SearchComponent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])
  const [showResults, setShowResults] = useState(false)

  // Mock search function - in a real app, this would call an API
  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setSearchResults([])
      setShowResults(false)
      return
    }

    setIsSearching(true)
    setShowResults(true)

    // Simulate API call delay
    setTimeout(() => {
      // Mock results based on query
      const results: SearchResult[] = [
        {
          id: "P12345",
          type: "patient",
          name: "Amit Patel",
          details: "42 years, Male, Blood Group: O+",
          tags: ["Hypertension", "Diabetes"],
        },
        {
          id: "P12346",
          type: "patient",
          name: "Priya Singh",
          details: "35 years, Female, Blood Group: B+",
          tags: ["Asthma"],
        },
        {
          id: "D10001",
          type: "doctor",
          name: "Dr. Rajesh Sharma",
          details: "Cardiologist, AIIMS Delhi",
        },
        {
          id: "R20001",
          type: "record",
          name: "Blood Test Report",
          details: "March 15, 2025 - Amit Patel",
        },
        {
          id: "H30001",
          type: "hospital",
          name: "AIIMS Delhi",
          details: "All India Institute of Medical Sciences",
        },
      ].filter(
        (result) =>
          result.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          result.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
          result.tags?.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())),
      )

      setSearchResults(results)
      setIsSearching(false)
    }, 1000)
  }

  const clearSearch = () => {
    setSearchQuery("")
    setSearchResults([])
    setShowResults(false)
  }

  return (
    <div className="relative w-full max-w-md">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search patients, doctors, records..."
            className="pl-10 pr-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          {searchQuery && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-0 top-0 h-full rounded-l-none"
              onClick={clearSearch}
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Clear</span>
            </Button>
          )}
        </div>
        <Button onClick={handleSearch} disabled={isSearching} className="bg-green-600 hover:bg-green-700">
          {isSearching ? <Loader2 className="h-4 w-4 animate-spin" /> : "Search"}
        </Button>
      </div>

      {showResults && (
        <Card className="absolute top-full left-0 right-0 mt-1 z-50 max-h-[400px] overflow-auto">
          <CardContent className="p-2">
            {isSearching ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-green-600" />
                <span className="ml-2">Searching...</span>
              </div>
            ) : searchResults.length === 0 ? (
              <div className="py-8 text-center text-muted-foreground">No results found for "{searchQuery}"</div>
            ) : (
              <div className="space-y-2">
                <div className="text-sm font-medium text-muted-foreground px-2 py-1">
                  {searchResults.length} results found
                </div>
                {searchResults.map((result) => (
                  <div key={result.id} className="flex items-start gap-3 p-2 rounded-md hover:bg-muted cursor-pointer">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-green-100 text-green-800">
                        {result.type === "patient"
                          ? "P"
                          : result.type === "doctor"
                            ? "D"
                            : result.type === "record"
                              ? "R"
                              : "H"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <div className="font-medium truncate">{result.name}</div>
                        <Badge variant="outline" className="ml-2">
                          {result.type === "patient"
                            ? "Patient"
                            : result.type === "doctor"
                              ? "Doctor"
                              : result.type === "record"
                                ? "Record"
                                : "Hospital"}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground truncate">{result.details}</div>
                      {result.tags && (
                        <div className="flex flex-wrap gap-1 mt-1">
                          {result.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
