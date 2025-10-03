import { useState } from "react";
import { Camera, Upload, CloudUpload, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface PrescriptionUploadProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PrescriptionUpload({ isOpen, onClose }: PrescriptionUploadProps) {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [medicines, setMedicines] = useState<Array<{
    id: string;
    name: string;
    quantity: string;
  }>>([{ id: "1", name: "", quantity: "" }]);

  const handleFileUpload = (file: File) => {
    setUploadedFile(file);
    // In real app, this would process the image with OCR
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFileUpload(file);
  };

  const addMedicine = () => {
    setMedicines([...medicines, { 
      id: Date.now().toString(), 
      name: "", 
      quantity: "" 
    }]);
  };

  const updateMedicine = (id: string, field: string, value: string) => {
    setMedicines(medicines.map(med => 
      med.id === id ? { ...med, [field]: value } : med
    ));
  };

  const searchAndAdd = (medicineId: string) => {
    const medicine = medicines.find(m => m.id === medicineId);
    if (medicine?.name && medicine?.quantity) {
      // In real app, this would search for the medicine and add to cart
      console.log(`Search and add: ${medicine.name}, quantity: ${medicine.quantity}`);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" data-testid="prescription-upload-modal">
        <DialogHeader>
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
              <Camera className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <DialogTitle className="text-2xl font-bold" data-testid="upload-title">
                Upload Prescription
              </DialogTitle>
              <p className="text-muted-foreground" data-testid="upload-description">
                Take a photo or upload your prescription to quickly add medicines to your cart
              </p>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Upload Area */}
          <Card>
            <CardContent className="p-8">
              <div
                className="border-2 border-dashed border-border rounded-xl p-12 text-center transition-colors hover:border-primary cursor-pointer"
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                onClick={() => document.getElementById('file-input')?.click()}
                data-testid="upload-area"
              >
                <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <CloudUpload className="w-10 h-10 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {uploadedFile ? uploadedFile.name : "Drop your prescription here"}
                </h3>
                <p className="text-muted-foreground mb-4">
                  or click to browse files
                </p>
                <div className="flex justify-center space-x-4">
                  <Button className="btn-primary" data-testid="upload-file-button">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload File
                  </Button>
                  <Button variant="outline" data-testid="take-photo-button">
                    <Camera className="w-4 h-4 mr-2" />
                    Take Photo
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-4">
                  Supports JPG, PNG, PDF up to 10MB
                </p>
                <input
                  id="file-input"
                  type="file"
                  accept="image/*,.pdf"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileUpload(file);
                  }}
                />
              </div>
            </CardContent>
          </Card>

          {/* Manual Entry Form */}
          {uploadedFile && (
            <Card>
              <CardHeader>
                <CardTitle data-testid="manual-entry-title">Add Medicines to Cart</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Review and manually add medicines from your prescription
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                {medicines.map((medicine) => (
                  <div
                    key={medicine.id}
                    className="p-4 rounded-lg bg-muted/50 border"
                    data-testid={`medicine-entry-${medicine.id}`}
                  >
                    <div className="grid md:grid-cols-4 gap-4 items-end">
                      <div className="md:col-span-2">
                        <Label htmlFor={`name-${medicine.id}`} className="text-sm font-medium mb-2 block">
                          Medicine Name
                        </Label>
                        <Input
                          id={`name-${medicine.id}`}
                          type="text"
                          placeholder="e.g., Metformin 500mg"
                          value={medicine.name}
                          onChange={(e) => updateMedicine(medicine.id, "name", e.target.value)}
                          data-testid={`medicine-name-${medicine.id}`}
                        />
                      </div>
                      <div>
                        <Label htmlFor={`quantity-${medicine.id}`} className="text-sm font-medium mb-2 block">
                          Quantity
                        </Label>
                        <Input
                          id={`quantity-${medicine.id}`}
                          type="number"
                          placeholder="60"
                          value={medicine.quantity}
                          onChange={(e) => updateMedicine(medicine.id, "quantity", e.target.value)}
                          data-testid={`medicine-quantity-${medicine.id}`}
                        />
                      </div>
                      <div>
                        <Button
                          className="w-full btn-primary"
                          onClick={() => searchAndAdd(medicine.id)}
                          data-testid={`search-add-${medicine.id}`}
                        >
                          <Search className="w-4 h-4 mr-2" />
                          Search & Add
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}

                <Button
                  variant="outline"
                  onClick={addMedicine}
                  className="text-primary hover:text-primary"
                  data-testid="add-another-medicine"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Another Medicine
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Information Banner */}
          <Alert className="bg-accent border-accent-foreground/20">
            <AlertDescription className="flex items-start space-x-3">
              <div className="w-5 h-5 bg-accent-foreground rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-bold text-accent">i</span>
              </div>
              <div>
                <h4 className="font-semibold text-accent-foreground mb-1">
                  Manual Entry Required
                </h4>
                <p className="text-sm text-accent-foreground">
                  Currently, you'll need to manually enter medicine details. Automatic OCR scanning coming in the next update!
                </p>
              </div>
            </AlertDescription>
          </Alert>
        </div>
      </DialogContent>
    </Dialog>
  );
}
