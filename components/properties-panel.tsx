import { useState } from 'react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { Slider } from '@/components/ui/slider';
import { ColorPicker } from '@/components/ui/color-picker';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

interface PropertiesPanelProps {
  // This would receive the selected element data
}

export function PropertiesPanel() {
  const [selectedElement, setSelectedElement] = useState<any>(null);
  const [isOpen, setIsOpen] = useState(false);

  // In a real implementation, this would subscribe to selection state
  // For now, we'll simulate with a placeholder

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <div className="flex h-12 items-center justify-between px-4 border-b border-border">
        <h2 className="text-lg font-semibold">Properties</h2>
        <div className="flex items-center space-x-2">
          <button className="rounded-md btn btn-sm" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle panel">
            {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {isOpen ? (
        <div className="flex-1 overflow-y-auto p-4">
          {selectedElement ? (
            <>
              <Accordion type="multiple" className="w-full">
                <AccordionItem>
                  <AccordionTrigger>
                    <span className="flex w-full justify-between">
                      <span className="text-sm font-medium">General</span>
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="element-name">Element Name</Label>
                        <Input
                          id="element-name"
                          defaultValue="Element Name"
                          onChange={(e) => {
                            // Update element name
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="element-type">Element Type</Label>
                        <Select value="text" onValueChange={(value) => {
                          // Update element type
                        }}>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select type..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="text">Text</SelectItem>
                            <SelectItem value="heading">Heading</SelectItem>
                            <SelectItem value="button">Button</SelectItem>
                            <SelectItem value="image">Image</SelectItem>
                            <SelectItem value="container">Container</SelectItem>
                            <SelectItem value="section">Section</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem>
                  <AccordionTrigger>
                    <span className="flex w-full justify-between">
                      <span className="text-sm font-medium">Layout</span>
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="width">Width</Label>
                        <div className="flex items-center space-x-2">
                          <Input
                            id="width"
                            type="number"
                            defaultValue="200"
                            onChange={(e) => {
                              // Update width
                            }}
                            className="w-24"
                          />
                          <select>
                            <option value="px">px</option>
                            <option value="%">%</option>
                            <option value="vw">vw</option>
                            <option value="vh">vh</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="height">Height</Label>
                        <div className="flex items-center space-x-2">
                          <Input
                            id="height"
                            type="number"
                            defaultValue="100"
                            onChange={(e) => {
                              // Update height
                            }}
                            className="w-24"
                          />
                          <select>
                            <option value="px">px</option>
                            <option value="%">%</option>
                            <option value="vw">vw</option>
                            <option value="vh">vh</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="position">Position</Label>
                        <div className="grid gap-2 grid-cols-2">
                          <div>
                            <Label htmlFor="left">Left</Label>
                            <Input
                              id="left"
                              type="number"
                              defaultValue="0"
                              onChange={(e) => {
                                // Update left
                              }}
                              className="w-24"
                            />
                            <select>
                              <option value="px">px</option>
                              <option value="%">%</option>
                              <option value="vw">vw</option>
                              <option value="vh">vh</option>
                            </select>
                          </div>
                          <div>
                            <Label htmlFor="top">Top</Label>
                            <Input
                              id="top"
                              type="number"
                              defaultValue="0"
                              onChange={(e) => {
                                // Update top
                              }}
                              className="w-24"
                            />
                            <select>
                              <option value="px">px</option>
                              <option value="%">%</option>
                              <option value="vw">vw</option>
                              <option value="vh">vh</option
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem>
                  <AccordionTrigger>
                    <span className="flex w-full justify-between">
                      <span className="text-sm font-medium">Appearance</span>
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="background-color">Background Color</Label>
                        <ColorPicker
                          defaultValue="#ffffff"
                          onChange={(value) => {
                            // Update background color
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="border">Border</Label>
                        <div className="grid gap-2 grid-cols-2">
                          <div>
                            <Label htmlFor="border-width">Width</Label>
                            <Input
                              id="border-width"
                              type="number"
                              defaultValue="0"
                              onChange={(e) => {
                                // Update border width
                              }}
                              className="w-24"
                            />
                            <select>
                              <option value="px">px</option>
                              <option value="em">em</option>
                              <option value="rem">rem</option>
                            </select>
                          </div>
                          <div>
                            <Label htmlFor="border-color">Color</Label>
                            <ColorPicker
                              defaultValue="#000000"
                              onChange={(value) => {
                                // Update border color
                              }}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="border-radius">Border Radius</Label>
                        <div className="grid gap-2 grid-cols-2">
                          <div>
                            <Label htmlFor="border-radius-top-left">Top Left</Label>
                            <Input
                              id="border-radius-top-left"
                              type="number"
                              defaultValue="0"
                              onChange={(e) => {
                                // Update border radius top left
                              }}
                              className="w-24"
                            />
                          </div>
                          <div>
                            <Label htmlFor="border-radius-top-right">Top Right</Label>
                            <Input
                              id="border-radius-top-right"
                              type="number"
                              defaultValue="0"
                              onChange={(e) => {
                                // Update border radius top right
                              }}
                              className="w-24"
                            />
                          </div>
                          <div>
                            <Label htmlFor="border-radius-bottom-left">Bottom Left</Label>
                            <Input
                              id="border-radius-bottom-left"
                              type="number"
                              defaultValue="0"
                              onChange={(e) => {
                                // Update border radius bottom left
                              }}
                              className="w-24"
                            />
                          </div>
                          <div>
                            <Label htmlFor="border-radius-bottom-right">Bottom Right</Label>
                            <Input
                              id="border-radius-bottom-right"
                              type="number"
                              defaultValue="0"
                              onChange={(e) => {
                                // Update border radius bottom right
                              }}
                              className="w-24"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="opacity">Opacity</Label>
                        <Slider
                          defaultValue={100}
                          min={0}
                          max={100}
                          onValueChange={(value) => {
                            // Update opacity
                          }}
                        />
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem>
                  <AccordionTrigger>
                    <span className="flex w-full justify-between">
                      <span className="text-sm font-medium">Typography</span>
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="font-family">Font Family</Label>
                        <Select value="system-ui" onValueChange={(value) => {
                          // Update font family
                        }}>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select font..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="system-ui">System UI</SelectItem>
                            <SelectItem value="Arial">Arial</SelectItem>
                            <SelectItem value="Helvetica">Helvetica</SelectItem>
                            <SelectItem value="Georgia">Georgia</SelectItem>
                            <SelectItem value="Times New Roman">Times New Roman</SelectItem>
                            <SelectItem value="Courier New">Courier New</SelectItem>
                            <SelectItem value="Verdana">Verdana</SelectItem>
                            <SelectItem value="Roboto">Roboto</SelectItem>
                            <SelectItem value="Open Sans">Open Sans</SelectItem>
                            <SelectItem value="Lato">Lato</SelectItem>
                            <SelectItem value="Montserrat">Montserrat</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="font-size">Font Size</Label>
                        <div className="flex items-center space-x-2">
                          <Input
                            id="font-size"
                            type="number"
                            defaultValue="16"
                            onChange={(e) => {
                              // Update font size
                            }}
                            className="w-24"
                          />
                          <select>
                            <option value="px">px</option>
                            <option value="em">em</option>
                            <option value="rem">rem</option>
                            <option value="pt">pt</option>
                            <option value="%">%</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="font-weight">Font Weight</Label>
                        <Select value="400" onValueChange={(value) => {
                          // Update font weight
                        }}>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select weight..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="100">Thin</SelectItem>
                            <SelectItem value="200">Extra Light</SelectItem>
                            <SelectItem value="300">Light</SelectItem>
                            <SelectItem value="400">Normal</SelectItem>
                            <SelectItem value="500">Medium</SelectItem>
                            <SelectItem value="600">Semi Bold</SelectItem>
                            <SelectItem value="700">Bold</SelectItem>
                            <SelectItem value="800">Extra Bold</SelectItem>
                            <SelectItem value="900">Black</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="text-align">Text Alignment</Label>
                        <Select value="left" onValueChange={(value) => {
                          // Update text alignment
                        }}>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select alignment..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="left">Left</SelectItem>
                            <SelectItem value="center">Center</SelectItem>
                            <SelectItem value="right">Right</SelectItem>
                            <SelectItem value="justify">Justify</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="text-color">Text Color</Label>
                        <ColorPicker
                          defaultValue="#000000"
                          onChange={(value) => {
                            // Update text color
                          }}
                        />
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem>
                  <AccordionTrigger>
                    <span className="flex w-full justify-between">
                      <span className="text-sm font-medium">Effects</span>
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="box-shadow">Box Shadow</Label>
                        <div className="flex items-center space-x-2">
                          <Switch
                            checked={false}
                            onCheckedChange={(checked) => {
                              // Enable/disable box shadow
                            }}
                          />
                          <span className="text-xs text-muted-foreground">Enable</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="text-shadow">Text Shadow</Label>
                        <div className="flex items-center space-x-2">
                          <Switch
                            checked={false}
                            onCheckedChange={(checked) => {
                              // Enable/disable text shadow
                            }}
                          />
                          <span className="text-xs text-muted-foreground">Enable</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="opacity">Opacity</Label>
                        <Slider
                          defaultValue={100}
                          min={0}
                          max={100}
                          onValueChange={(value) => {
                            // Update opacity
                          }}
                        />
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </>
          ) : (
            <div className="flex h-full items-center justify-center text-muted-foreground">
              Select an element to view properties
            </div>
          )}
        </div>
      ) : (
        <div className="h-0 overflow-hidden transition-all duration-200">
          {/* Collapsed state */}
        </div>
      )}
    </div>
  );
}