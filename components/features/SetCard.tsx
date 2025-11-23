import Link from 'next/link';
import { Folder, MoreVertical } from 'lucide-react';
import { WordSet } from '@/lib/schemas';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface SetCardProps {
    set: WordSet;
}

export function SetCard({ set }: SetCardProps) {
    return (
        <Link href={`/sets/${set.id}`} className="block group">
            <Card className="h-full transition-all hover:shadow-md hover:border-blue-200 cursor-pointer">
                <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                    <div className="flex items-center space-x-2">
                        <div className="p-2 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                            <Folder className="h-5 w-5 text-blue-600" />
                        </div>
                        <CardTitle className="text-lg group-hover:text-blue-700 transition-colors">
                            {set.name}
                        </CardTitle>
                    </div>
                    {/* Future: Dropdown menu for edit/delete */}
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreVertical className="h-4 w-4 text-gray-500" />
                    </Button>
                </CardHeader>
                <CardContent>
                    <CardDescription className="line-clamp-2 mb-4">
                        {set.description || 'No description'}
                    </CardDescription>
                    <div className="flex items-center text-sm text-gray-500">
                        <span className="font-medium text-gray-900 mr-1">{set.words.length}</span>
                        terms
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
}
