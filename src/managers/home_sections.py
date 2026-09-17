import json
import asyncio
from dataclasses import dataclass
from typing import Any, Dict, List, Optional

from supabase import Client


@dataclass
class HomeSection:
    section_key: str
    section_label: str
    title: str
    subtitle: str
    description: str
    image_url: str
    icon: str
    sort_order: int
    is_active: bool
    metadata: Dict[str, Any]


class HomeSectionManager:
    """Manages home section content stored in Supabase."""

    def __init__(self, supabase: Client):
        self.supabase = supabase

    async def fetch_sections(self) -> List[HomeSection]:
        response = await self.supabase.from_("home_sections").select("*").order("sort_order")
        if response.error:
            raise RuntimeError(f"Failed to fetch home sections: {response.error}")
        return [self._to_home_section(row) for row in response.data or []]

    async def fetch_active_sections(self) -> List[HomeSection]:
        sections = await self.fetch_sections()
        return [section for section in sections if section.is_active]

    async def get_section(self, section_key: str) -> Optional[HomeSection]:
        response = await self.supabase.from_("home_sections").select("*").eq("section_key", section_key).limit(1)
        if response.error:
            raise RuntimeError(f"Failed to fetch section {section_key}: {response.error}")
        return self._to_home_section(response.data[0]) if response.data else None

    async def save_section(self, section: HomeSection) -> None:
        data = {
            "section_key": section.section_key,
            "section_label": section.section_label,
            "title": section.title,
            "subtitle": section.subtitle,
            "description": section.description,
            "image_url": section.image_url,
            "icon": section.icon,
            "sort_order": section.sort_order,
            "is_active": section.is_active,
            "metadata": json.dumps(section.metadata),
        }
        if section.id:
            response = await self.supabase.from_("home_sections").update(data).eq("id", section.id)
        else:
            data["id"] = None
            response = await self.supabase.from_("home_sections").insert(data).select("id").single()
        if response.error:
            raise RuntimeError(f"Failed to save section: {response.error}")

    async def delete_section(self, section_id: str) -> None:
        response = await self.supabase.from_("home_sections").delete().eq("id", section_id)
        if response.error:
            raise RuntimeError(f"Failed to delete section: {response.error}")

    async def reorder_sections(self, ordered_keys: List[str]) -> None:
        updates = []
        for idx, key in enumerate(ordered_keys, start=1):
            updates.append({"section_key": key, "sort_order": idx})
        for update in updates:
            response = await self.supabase.from_("home_sections").update(update).eq("section_key", update["section_key"])
            if response.error:
                raise RuntimeError(f"Failed to reorder section: {response.error}")

    @staticmethod
    def _to_home_section(row: Dict[str, Any]) -> HomeSection:
        metadata = row.get("metadata") or {}
        if isinstance(metadata, str):
            try:
                metadata = json.loads(metadata)
            except json.JSONDecodeError:
                metadata = {}
        return HomeSection(
            id=row.get("id") or "",
            section_key=row.get("section_key") or "",
            section_label=row.get("section_label") or "",
            title=row.get("title") or "",
            subtitle=row.get("subtitle") or "",
            description=row.get("description") or "",
            image_url=row.get("image_url") or "",
            icon=row.get("icon") or "",
            sort_order=int(row.get("sort_order") or 0),
            is_active=bool(row.get("is_active", True)),
            metadata=metadata,
        )
