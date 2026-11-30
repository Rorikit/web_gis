from django.db import migrations


def archive_fixed_damages(apps, schema_editor):
    """Повреждения с заполненной датой устранения должны находиться в архиве."""
    Damage = apps.get_model('incidents', 'Damage')
    Damage.objects.filter(fixed_at__isnull=False, archived=False).update(archived=True)


class Migration(migrations.Migration):

    dependencies = [
        ('incidents', '0006_requestarchive'),
    ]

    operations = [
        migrations.RunPython(archive_fixed_damages, migrations.RunPython.noop),
    ]
