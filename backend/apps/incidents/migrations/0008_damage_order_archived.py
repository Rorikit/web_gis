from django.db import migrations, models


def sync_order_archive(apps, schema_editor):
    """Архив ордеров зависит только от даты закрытия ордера.

    Ранее архив ордера был общим с архивом повреждений, поэтому ордера
    с заполненной датой устранения повреждения попадали в архив ошибочно.
    """
    Damage = apps.get_model('incidents', 'Damage')
    Damage.objects.filter(order_closed_at__isnull=False).update(order_archived=True)
    Damage.objects.filter(order_closed_at__isnull=True).update(order_archived=False)


class Migration(migrations.Migration):

    dependencies = [
        ('incidents', '0007_archive_fixed_damages'),
    ]

    operations = [
        migrations.AddField(
            model_name='damage',
            name='order_archived',
            field=models.BooleanField(default=False),
        ),
        migrations.RunPython(sync_order_archive, migrations.RunPython.noop),
    ]
