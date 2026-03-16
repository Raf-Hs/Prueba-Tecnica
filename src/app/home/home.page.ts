import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, AlertController } from '@ionic/angular';
import { ItemService, Item } from '../services/item';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  items: Item[] = [];
  isEditing = false;
  editingItem: Item | null = null;

  constructor(
    private itemService: ItemService,
    private alertController: AlertController
  ) {}

  ngOnInit() {
    this.loadItems();
  }

  async loadItems() {
    this.items = await this.itemService.getItems();
  }

  async presentAlert(title: string, item?: Item) {
    const alert = await this.alertController.create({
      header: title,
      inputs: [
        {
          name: 'name',
          type: 'text',
          placeholder: 'Nombre',
          value: item ? item.name : '',
        },
        {
          name: 'description',
          type: 'text',
          placeholder: 'Descripción',
          value: item ? item.description : '',
        },
      ],
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
        },
        {
          text: item ? 'Actualizar' : 'Agregar',
          handler: async (data) => {
            if (data.name && data.description) {
              if (item) {
                await this.itemService.updateItem(item.id, data.name, data.description);
              } else {
                await this.itemService.addItem(data.name, data.description);
              }
              this.loadItems();
            }
          },
        },
      ],
    });

    await alert.present();
  }

  async deleteItem(item: Item) {
    const alert = await this.alertController.create({
      header: 'Confirmar eliminación',
      message: `¿Estás seguro de eliminar "${item.name}"?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
        },
        {
          text: 'Eliminar',
          handler: async () => {
            await this.itemService.deleteItem(item.id);
            this.loadItems();
          },
        },
      ],
    });

    await alert.present();
  }

  editItem(item: Item) {
    this.presentAlert('Editar Item', item);
  }

  addItem() {
    this.presentAlert('Nuevo Item');
  }
}
