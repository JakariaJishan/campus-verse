"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import { useState } from "react"

export default function SeedPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const { toast } = useToast()

  const createDummyUser = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/seed', {
        method: 'POST',
      })

      const data = await response.json()
      
      if (response.ok) {
        setResult(data)
        toast({
          title: "Success",
          description: "Dummy user created successfully!",
        })
      } else {
        toast({
          title: "Error",
          description: data.message || "Something went wrong",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create dummy user",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Create Dummy User</CardTitle>
          <CardDescription>
            This will create a test user with sample data for development
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button 
            onClick={createDummyUser} 
            disabled={isLoading}
            className="w-full"
          >
            {isLoading ? "Creating..." : "Create Dummy User"}
          </Button>
          
          {result && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
              <h3 className="font-medium text-green-800 mb-2">User Created Successfully!</h3>
              <div className="text-sm text-green-700 space-y-1">
                <p><strong>Name:</strong> {result.user.name}</p>
                <p><strong>Email:</strong> {result.user.email}</p>
                <p><strong>Password:</strong> {result.user.password}</p>
                <p><strong>Role:</strong> {result.user.role}</p>
                <p><strong>College:</strong> {result.user.college}</p>
              </div>
              <p className="text-xs text-green-600 mt-2">
                You can now use these credentials to sign in to the application.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

