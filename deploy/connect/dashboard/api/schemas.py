# schemas.py
# Request shapes for the dashboard API (dashboard/architecture.md Section 3). These only check the form of a
# request (types, required fields, sizes); the values themselves go through the simulator's input check
# (A25), which reports problems instead of refusing the request.

from typing import Literal, Optional

from pydantic import BaseModel, ConfigDict, Field

MAX_PARTS = 120          # 6 slots x 20 manufacturers


class Part(BaseModel):
    model_config = ConfigDict(extra="forbid")
    slot: str
    manufacturer: str = ""
    op_temp_c: Optional[float] = None
    test_temp_c: Optional[float] = None
    test_hours: Optional[float] = None
    sample_size: Optional[float] = None
    failures: Optional[float] = None
    ea_ev: Optional[float] = None
    unit_price_usd: Optional[float] = None
    qty_per_vehicle: Optional[float] = None
    hours_powered: Optional[float] = None        # A29: blank = the mission hours
    fit: Optional[float] = None
    mttf_hours: Optional[float] = None
    ref_temp_c: Optional[float] = None
    conf_level: Optional[float] = None
    basis: Optional[str] = None


class System(BaseModel):
    model_config = ConfigDict(extra="forbid")
    mission_hours: float = Field(2920.0, gt=0)
    target_r: float = Field(0.999, gt=0, lt=1)
    fleet_size: float = Field(1000.0, gt=0)
    replacement_cost: Optional[float] = Field(None, ge=0)


class EvaluateRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    system: System = System()
    slots: dict[str, Literal["series", "parallel"]] = {}
    parts: list[Part] = Field(..., min_length=1, max_length=MAX_PARTS)


class PreviewRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    system: System = System()
    part: Part


class FiguresRequest(EvaluateRequest):
    theme: Literal["dark", "light"] = "dark"


class ExportRequest(EvaluateRequest):
    format: Literal["xlsx", "pdf"] = "xlsx"
    sections: list[Literal["recommendation", "circuits", "scenarios", "figures"]] = Field(..., min_length=1)
